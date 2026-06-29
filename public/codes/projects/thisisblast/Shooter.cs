using UnityEngine;
using System;
using System.Collections.Generic;
using System.Collections;
using DG.Tweening;

namespace ThisIsBlast.Shooters
{
    [RequireComponent(typeof(BoxCollider))]
    public class Shooter : MonoBehaviour, ITapable
    {
        [SerializeField] private SOShooterConfig _config;
        [SerializeField] private ShooterRendererReferences _shooterRendererReferences;
        [SerializeField] private Connector _connector;
        [SerializeField] private Transform _muzzle;

        private ShooterRenderer _shooterRenderer;

        private ShooterType _shooterType;
        private IProjectilePool _projectilePool;
        private ShootersGridManager _shootersGridManager;
        private IBlocksProvider _frontRowBlocksProvider;
        private DocksManager _docksManager;
        private ShooterColumn _column;
        private Shooter _partner;
        private Dock _dock;
        private IShooterPool _shooterPool;
        private List<Block> _targetBlocks = new List<Block>();

        private Transform _leftTarget;
        private Transform _rightTarget;
        private Transform _moveToTargetCurrent;
        private Vector3 _moveOutExitPosition;

        private Tween _moveTween;
        private Sequence _moveToTargetSequence;

        private Color _outlineColor;
        private Color _baseColor;

        private int _ammoCapacity;

        private bool _isActive = false;
        private bool _isLeader = false;
        private bool _isSurprise = false;
        private Coroutine _aimAndShootRoutine;

        public int AmmoCapacity => _ammoCapacity;
        public bool IsConnected => _partner != null;
        public bool IsActive => _isActive;
        public bool IsTapable => _isActive;
        public ShooterType ShooterType => _shooterType;
        public ShooterColumn Column => _column;

        private Action _highlightOnComplete;

        #region Unity Lifecycle

        private void Awake() => CacheInitialState();
        private void Start() => CacheServices();

        #endregion

        #region Initialize Method

        public void Init(IBlocksProvider blocksProvider,
                        ShooterColumn column,
                         ShooterType shooterType,
                         int ammoCapacity,
                         bool isSurpriseShooter,
                         ShooterColorData colorData,
                         Transform left,
                         Transform right)
        {
            _frontRowBlocksProvider = blocksProvider;
            _leftTarget = left;
            _rightTarget = right;

            _column = column;
            _ammoCapacity = ammoCapacity;
            _shooterType = shooterType;

            _isSurprise = isSurpriseShooter;

            _baseColor = colorData.baseColor;
            _outlineColor = colorData.outlineColor;

            _shooterRenderer.SetColors(_baseColor, _outlineColor);
        }

        public void SetLeader(bool isLeader) => _isLeader = isLeader;

        public bool IsPartner(Shooter shooter) => IsConnected && _partner == shooter;

        public void Connect(Shooter shooter)
        {
            if (shooter == null) return;

            ConnectInternal(shooter);

            shooter.ConnectInternal(this);
        }

        public void Spawn(Vector3 worldPosition)
        {
            _shooterRenderer.SetBodyTextureToClear();
            _shooterRenderer.HideFeet();

            transform.position = worldPosition;
            gameObject.SetActive(true);

            _shooterRenderer.UpdateAmmoCountText(_ammoCapacity);

            if (IsConnected)
            {
                _connector.ActivateConstraint();

                if (!_isLeader) return;

                _partner._connector.ActivateConstraint();

                bool isPartnerAtFront = _partner.Column == _column && _column.IsShooterAt(0, _partner);
                bool isBehindPartner = _partner.Column == _column && _column.IsShooterAt(1, this);

                _partner.TriggerState();

                if (isPartnerAtFront && isBehindPartner)
                {
                    EnterActiveState();
                    return;
                }
            }

            TriggerState();
        }

        public void DisplaceToDock(Dock dock)
        {
            _dock = dock;

            _shooterRenderer.StopIdle();

            _moveTween?.Kill();

            _moveTween = transform.DOJump(
                    _dock.dockTransform.position,
                    _config.JumpHeight,
                    _config.JumpCount,
                    0.2f
                )
                .SetDelay(_config.JumpDelay)
                .SetEase(_config.DisplaceToDockEase)
                .OnComplete(OnArrivedAtDock);
        }

        public void Highlight(Action onComplete)
        {
            _highlightOnComplete = onComplete;
            _shooterRenderer.Highlight(OnHighlightComplete);
        }

        public void EnterInactiveState()
        {
            if (!_isSurprise)
            {
                _shooterRenderer.ApplyInactiveStateVisuals(IsConnected);
                return;
            }

            _shooterRenderer.Wrap();

            _isActive = false;
        }

        public void EnterActiveState()
        {
            if (_isActive) return;

            _shooterRenderer.SetFontColor(Color.white);

            if (_isSurprise)
            {
                _shooterRenderer.Reveal(HandleActiveState);
                return;
            }

            HandleActiveState();
        }

        public void AddAmmo(int amount)
        {
            _ammoCapacity += amount;
            _shooterRenderer.UpdateAmmoCountText(_ammoCapacity);
        }

        public void Tap()
        {
            if (!_isActive) return;

            if (_partner != null)
            {
                SetLeader(true);
                _partner.SetLeader(false);
            }

            if (IsConnected)
            {
                if (!_partner.IsActive) return;

                if (!_docksManager.TryOccupyPairedDocks(this, _partner, out Dock dockA, out Dock dockB))
                    return;

                _dock = dockA;
                _partner._dock = dockB;

                GameEvent.Publish(new PlayOneShotAudioEventData(_config.SelectSFX));

                _isActive = false;
                _shooterRenderer.TapPunchTween();
                MoveToDock(_dock);

                _partner._isActive = false;
                _partner._shooterRenderer.TapPunchTween();
                _partner.MoveToDock(_partner._dock);
                return;
            }

            if (!_docksManager.TryOccupyDock(this, out Dock dock))
                return;

            _dock = dock;

            GameEvent.Publish(new PlayOneShotAudioEventData(_config.SelectSFX));
            _isActive = false;
            _shooterRenderer.TapPunchTween();
            MoveToDock(_dock);
        }

        public void EnterAimState()
        {
            if (_ammoCapacity <= 0 || _aimAndShootRoutine != null) return;

            _docksManager.UnregisterRestingShooter(this);
            UnsubscribeFromGridUpdate();

            _aimAndShootRoutine = StartCoroutine(CheckAndShoot());
        }

        public void ExitMergeState()
        {
            GameEvent.Publish(new OccupiedDockEventData(_dock));
            EnterAimState();
        }

        public void ExitShootState()
        {
            if (_aimAndShootRoutine != null)
            {
                StopCoroutine(_aimAndShootRoutine);
                _aimAndShootRoutine = null;
            }

            _shooterRenderer.ResetRotation();
        }

        public void OnConsumeShooters()
        {
            GameEvent.Publish(new ShooterMergedEventData());

            foreach (Block block in _targetBlocks)
                block.SetReservation(false);
        }

        public void Release()
        {
            UnsubscribeFromGridUpdate();

            OnConsumeShooters();

            _docksManager.UnregisterRestingShooter(this);
            Despawn();
        }

        public void UpdateAmmoCountText() => _shooterRenderer.UpdateAmmoCountText(_ammoCapacity);

        public void MoveForward(Vector3 targetPos)
        {
            _moveTween?.Kill();

            _moveTween = transform.DOJump(targetPos,
                                          _config.JumpHeight,
                                          _config.JumpCount,
                                          0.2f)
                                          .SetDelay(_config.JumpDelay)
                                          .SetEase(_config.MoveForwardJumpEase)
                                          .OnComplete(OnMoveForwardComplete);
        }

        public void PlayMergeFX() => _shooterRenderer.PlayMergeFX();
        public void PlayMergeSound() => GameEvent.Publish(new PlayOneShotAudioEventData(_config.MergeSFX));
        public void SetPool(IShooterPool shooterPool) => _shooterPool = shooterPool;

        public void MoveOut()
        {
            ExitShootState();

            if (_dock == null)
                return;

            UnsubscribeFromGridUpdate();

            Transform sharedTarget = GetClosestExit();

            if (_partner != null)
            {
                _partner.MoveOut(sharedTarget);
            }

            MoveOut(sharedTarget);
        }

        #endregion

        #region Connector Methods

        private void ConnectInternal(Shooter shooter)
        {
            _partner = shooter;
            _connector.SetConstraintTargets(startTarget: transform, endTarget: _partner.transform);

            if (!_isLeader)
            {
                _isActive = false;
                return;
            }

            if (_isActive)
                _shooterRenderer.ApplyActiveStateVisuals(IsConnected);
        }

        private void TriggerState()
        {
            bool isAtFront = _column.IsShooterAt(0, this);

            if (isAtFront)
                EnterActiveState();
            else
                EnterInactiveState();
        }

        #endregion

        private void CacheInitialState() => _shooterRenderer = new ShooterRenderer(_shooterRendererReferences,
                                                                                   transform,
                                                                                   _config);

        private void CacheServices()
        {
            _projectilePool = ServiceLocator.Get<IProjectilePool>();
            _docksManager = ServiceLocator.Get<DocksManager>();
            _shootersGridManager = ServiceLocator.Get<ShootersGridManager>();
        }

        private void OnHighlightComplete() => _highlightOnComplete?.Invoke();

        #region State Methods

        private void HandleActiveState()
        {
            _shooterRenderer.ApplyActiveStateVisuals(IsConnected);
            _shooterRenderer.StartIdle();
            _isActive = true;
        }

        #endregion

        private void ResetRotation() => _shooterRenderer.ResetRotation();

        private void Despawn()
        {
            _ammoCapacity = 0;
            _shooterType = default;
            _partner = null;
            _connector.gameObject.SetActive(false);
            _isActive = false;

            UnsubscribeFromGridUpdate();

            if (_dock != null)
            {
                _docksManager.ReleaseDock(_dock);
                _dock = null;
            }

            _targetBlocks.Clear();

            ExitShootState();

            _shooterRenderer.KillAllTweens();
            _moveTween?.Kill();
            _moveToTargetSequence?.Kill();

            _shooterRenderer.ResetVisualState();

            gameObject.SetActive(false);
            _shooterPool.ReturnToPool(this);
        }

        private void Shoot(Block targetBlock)
        {
            if (targetBlock == null) return;

            Vector3 direction = targetBlock.transform.position - transform.position;
            direction.y = 0f;
            Quaternion targetRotation = Quaternion.LookRotation(direction);

            _shooterRenderer.RotateToward(targetRotation);

            Projectile projectile = _projectilePool.GetProjectile();

            projectile.Launch(_muzzle.position, targetBlock);

            if (targetBlock.ConsumesAmmo)
            {
                _ammoCapacity -= 1;
                _shooterRenderer.UpdateAmmoCountText(_ammoCapacity);

                if (_ammoCapacity <= 0)
                {
                    Highlight(null);

                    if (IsConnected)
                    {
                        if (_partner.AmmoCapacity <= 0)
                        {
                            _partner.Highlight(null);
                            _partner.MoveOut();
                        }
                        else
                        {
                            EnterIdleRestState();
                            return;
                        }
                    }

                    MoveOut();
                }
            }

            Vector3 recoilDir = -targetBlock.transform.forward * _config.RecoilStrength;

            transform.DOPunchPosition(recoilDir, _config.RecoilDuration / 2f, vibrato: _config.RecoilVibrato, elasticity: _config.RecoilElasticity)
                .SetEase(_config.RecoilEase)
                .SetUpdate(UpdateType.Normal, true);
        }

        private void OnMoveForwardComplete()
        {
            bool isFront = _column.IsShooterAt(0, this);

            if (isFront || (IsConnected && _column.IsShooterAt(0, _partner) && _column.IsShooterAt(1, this)))
                EnterActiveState();
        }

        private void MoveOut(Transform target)
        {
            if (_dock == null || target == null)
                return;

            bool exitingLeft = target == _leftTarget;

            bool shouldMoveForwardFirst =
                _docksManager.IsExitBlocked(_dock, exitingLeft);

            _docksManager.ReleaseDock(_dock);
            _dock = null;

            _shooterRenderer.StopIdle();
            _shooterRenderer.KillRotationTween();
            _shooterRenderer.StartFeetMovement(_config.MoveOutColor, Color.clear, 0);

            _moveToTargetSequence?.Kill();

            _moveToTargetSequence = DOTween.Sequence();

            _moveToTargetSequence.Append(BuildStandUpTween(out Vector3 standPosition));

            Vector3 forwardPosition =
                standPosition + transform.forward * _config.MoveForwardOffset;

            _moveOutExitPosition = new Vector3(
                target.position.x,
                standPosition.y,
                forwardPosition.z);

            if (shouldMoveForwardFirst)
            {
                _moveToTargetSequence.Append(
                    transform.DOMoveZ(
                        forwardPosition.z,
                        _config.MoveForwardStepDuration)
                    .SetEase(_config.MoveForwardStepEase));
            }

            _moveToTargetSequence.AppendCallback(OnMoveOutRotateTowardExit);

            float moveOutDistance = Vector3.Distance(transform.position, _moveOutExitPosition);
            float moveOutDuration = moveOutDistance / _config.MoveOutSpeed;

            _moveToTargetSequence.Append(
                transform.DOMove(
                    _moveOutExitPosition,
                    moveOutDuration)
                .SetEase(_config.MoveOutEase));

            _moveToTargetSequence.OnComplete(Despawn);
        }

        private void OnMoveOutRotateTowardExit()
        {
            Vector3 direction = _moveOutExitPosition - transform.position;
            direction.y = 0f;
            float moveOutRotateDuration = 0.2f;

            if (direction != Vector3.zero)
                _shooterRenderer.RotateToward(Quaternion.LookRotation(direction), moveOutRotateDuration);
        }

        private Transform GetClosestExit()
        {
            if (_leftTarget == null || _rightTarget == null)
                return null;

            float totalLeft = Vector3.Distance(transform.position, _leftTarget.position);
            float totalRight = Vector3.Distance(transform.position, _rightTarget.position);

            if (IsConnected)
            {
                totalLeft += Vector3.Distance(_partner.transform.position, _leftTarget.position);
                totalRight += Vector3.Distance(_partner.transform.position, _rightTarget.position);
            }

            return totalLeft < totalRight ? _leftTarget : _rightTarget;
        }

        private void MoveToDock(Dock dock)
        {
            MoveToTarget(dock.dockTransform);

            _shootersGridManager.OnMoveToDock(this);
        }

        private void MoveToTarget(Transform target)
        {
            _shooterRenderer.StopIdle();
            _shooterRenderer.StartFeetMovement(_baseColor, Color.black, _config.LightOutlineWidth);

            _moveToTargetSequence?.Kill();

            Vector3 startPosition = transform.position;

            _moveToTargetCurrent = target;

            _moveToTargetSequence = DOTween.Sequence();

            _moveToTargetSequence.Append(BuildStandUpTween(out Vector3 standPosition));

            Vector3 targetPosition = new Vector3(
                target.position.x,
                standPosition.y,
                target.position.z);

            Vector3 sitPosition = new Vector3(
                targetPosition.x,
                startPosition.y,
                targetPosition.z);

            float moveDistance = Vector3.Distance(transform.position, targetPosition);
            float moveDuration = moveDistance / _config.MoveToDockSpeed;

            _moveToTargetSequence.Append(
                transform.DOMove(
                    targetPosition,
                    moveDuration)
                .SetEase(_config.MoveToTargetEase)
                .OnUpdate(OnMoveToTargetUpdate));

            _moveToTargetSequence.Append(
                transform.DOMoveY(
                    sitPosition.y,
                    _config.SitDownDuration)
                .SetEase(_config.SitDownEase));

            _moveToTargetSequence.Join(
                transform.DORotate(
                    Vector3.zero,
                    _config.DockSitRotateDuration)
                .SetEase(_config.DockSitRotateEase));

            _moveToTargetSequence.Play().OnComplete(OnArrivedAtDock);
        }

        private void OnMoveToTargetUpdate()
        {
            Vector3 direction = _moveToTargetCurrent.position - transform.position;
            direction.y = 0f;

            if (direction != Vector3.zero)
                transform.rotation = Quaternion.LookRotation(direction);
        }

        private void OnArrivedAtDock()
        {
            _shooterRenderer.StopFeetMovement();
            _shooterRenderer.ApplyReservedStateVisuals(IsConnected);
            EnterAimState();
            GameEvent.Publish(new OccupiedDockEventData(_dock));
        }

        private Tween BuildStandUpTween(out Vector3 standPosition)
        {
            standPosition = transform.position + Vector3.up * _config.StandUpOffsetY;
            return transform.DOMoveY(standPosition.y, _config.StandUpDuration).SetEase(_config.StandUpEase);
        }

        private void UnsubscribeFromGridUpdate() => _frontRowBlocksProvider.OnUpdateGrid -= EnterAimState;
        private void SubscribeToGridUpdate() => _frontRowBlocksProvider.OnUpdateGrid += EnterAimState;

        private void EnterIdleRestState()
        {
            _aimAndShootRoutine = null;

            _docksManager.RegisterRestingShooter(this);

            ResetRotation();
            SubscribeToGridUpdate();
        }

        public void EnterMergeState()
        {
            UnsubscribeFromGridUpdate();

            ExitShootState();
        }

        private IEnumerator CheckAndShoot()
        {
            while (_ammoCapacity > 0)
            {
                int targetCount = _ammoCapacity;

                _targetBlocks = _frontRowBlocksProvider.GetFrontRowBlocks(_shooterType, targetCount);

                if (!_shooterRenderer.IsIdlePlaying())
                    _shooterRenderer.StartIdle();

                if (_targetBlocks.Count == 0)
                {
                    ResetRotation();

                    yield return new WaitForSeconds(_config.ShootRate);

                    _targetBlocks = _frontRowBlocksProvider.GetFrontRowBlocks(_shooterType, targetCount);

                    if (_targetBlocks.Count == 0)
                    {
                        EnterIdleRestState();
                        yield break;
                    }
                }

                _shooterRenderer.StopIdle();

                foreach (Block block in _targetBlocks)
                {
                    if (block == null)
                        continue;

                    Shoot(block);

                    if (!block.ConsumesAmmo)
                        block.SetReservation(false);

                    yield return new WaitForSeconds(_config.ShootRate);
                }
            }

            _aimAndShootRoutine = null;
        }
    }
}