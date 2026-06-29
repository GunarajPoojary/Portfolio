using DG.Tweening;
using UnityEngine;

namespace ThisIsBlast
{
    public abstract class Block : MonoBehaviour, IHittable
    {
        [SerializeField] protected float _hideZDistance = 6f;
        [SerializeField] protected float _hideYDistance = 0.1f;
        [SerializeField] protected bool _consumeAmmo = true;
        [SerializeField] protected MeshRenderer _renderer;

        [SerializeField] protected SOBlockDropConfig _blockDropConfig;

        protected BlockLayer _layer;
        protected BlockColumn _column;
        protected BlockType _blockType = BlockType.None;

        protected bool _isReserved = false;

        private IBlockPool _objectPool;

        protected Tween _dropdowntween;

        public BlockType BlockType => _blockType;
        public BlockLayer Layer => _layer;
        public BlockColumn Column => _column;

        public bool IsReserved => _isReserved;
        public bool ConsumesAmmo => _consumeAmmo;
        public Vector3 WorldPosition => transform.position;

        public abstract void TakeHit();

        public virtual void Init(BlockType blockType, BlockLayer layer, BlockColumn column)
        {
            _blockType = blockType;
            _layer = layer;
            _column = column;
        }

        public void SetPool(IBlockPool objectPool) => _objectPool = objectPool;

        public virtual void Spawn(Vector3 worldPosition)
        {
            _isReserved = false;
            transform.position = worldPosition;

            transform.localScale = Vector3.one;

            UpdateVisibility();
        }

        public virtual void Despawn()
        {
            gameObject.SetActive(false);

            transform.DOKill();
            transform.localScale = Vector3.one;
            _objectPool.ReturnToPool(this);
        }

        public void SetReservation(bool isReserved) => _isReserved = isReserved;

        public virtual void DropDown(float targetWorldZ, float duration)
        {
            _dropdowntween.Kill();
            _dropdowntween = transform
                .DOMoveZ(targetWorldZ, duration)
                .SetEase(_blockDropConfig.DropEase)
            .OnComplete(() =>
            {
                Vector3 wobbleDir = transform.forward * _blockDropConfig.DropMagnitude;
                transform.DOPunchPosition(-wobbleDir, 0.15f, vibrato: 2, elasticity: 0.5f)
                    .SetEase(Ease.OutBounce)
                    .SetId("cubeMoveWobble");
                UpdateVisibility();
            }).SetDelay(_blockDropConfig.DropDuration);
        }

        protected virtual void UpdateVisibility()
        {
            bool isOnBottomLayer = transform.position.y < _hideYDistance;
            bool isInsideGate = transform.position.z > _hideZDistance;

            if (!isOnBottomLayer && isInsideGate)
                gameObject.SetActive(false);
            else
                gameObject.SetActive(true);
        }
    }
}