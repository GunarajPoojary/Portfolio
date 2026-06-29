using DG.Tweening;
using UnityEngine;

namespace ThisIsBlast
{
    public class PigBlock : Block, IImpactable
    {
        [SerializeField] private GameObject _pigIntact;
        [SerializeField] private SOPigBlockConfig _config;
        [SerializeField] private AudioClip _blastSound;

        [SerializeField] private BlastBehaviour _blastBehaviour;

        [SerializeField] private PunchBallBehaviour _punchBallBehaviour;

        private int _hitCount = 0;
        private Vector3 _baseScale;
        private Camera _mainCam;

        private void Awake() => Init();

        private void Init()
        {
            _mainCam = Camera.main;
            _baseScale = transform.localScale;
        }

        public override void Spawn(Vector3 worldPosition)
        {
            base.Spawn(worldPosition);

            _hitCount = 0;
            _blastBehaviour.Hide();
            _punchBallBehaviour.ResetState();
            _pigIntact.SetActive(true);
            transform.localScale = _baseScale;
        }

        public override void TakeHit()
        {
            _hitCount++;

            float targetScale = 1f + _config.ScaleStep * _hitCount;

            transform.DOScale(_baseScale * targetScale, 0.1f).SetEase(Ease.OutBack);

            if (_hitCount == _config.HitsToExplode)
            {
                Blast();
                return;
            }
        }

        private bool IsOnFrontRow() => _layer.IsFrontBlock(this);

        private void Blast()
        {
            GameEvent.Publish(new BlockDestroyedEventData(this));
            transform.DOKill();

            _pigIntact.SetActive(false);
            _blastBehaviour.Blast(_pigIntact.transform.localScale, Despawn);

            GameEvent.Publish(new PlayOneShotAudioEventData(_blastSound));
        }

        protected override void UpdateVisibility()
        {
            bool isInsideGate = transform.position.z > _hideZDistance;

            if (isInsideGate)
            {
                gameObject.SetActive(false);
                return;
            }
            else
            {
                gameObject.SetActive(true);
            }


            if (!IsOnFrontRow())
            {
                if (_mainCam != null)
                {
                    transform.rotation = Quaternion.Euler(Vector3.right * _config.CameraLookAngle);
                }
            }
            else
            {
                transform.rotation = Quaternion.identity;
            }
        }

        public void TakeImpact(Vector3 impactVelocity)
        {
            _punchBallBehaviour.TakeImpact(-impactVelocity);
        }
    }
}