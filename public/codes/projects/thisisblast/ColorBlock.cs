using DG.Tweening;
using ThisIsBlast.Utility;
using UnityEngine;

namespace ThisIsBlast
{
    public class ColorBlock : Block, IImpactable
    {
        [SerializeField] private ParticleSystem _splatParticleFX;
        [SerializeField] private SOBlockSquishConfig _blockSquishConfig;
        [SerializeField] private SOBlockColorMapConfig _blockColorMapConfig;

        [SerializeField] private WobbleBehaviour _wobbleBehaviour;

        private static readonly int _ColorID = Shader.PropertyToID("_Color");
        private static readonly int _ShadowColorID = Shader.PropertyToID("_ShadowColor");

        public override void Spawn(Vector3 worldPosition)
        {
            SetColor();
            base.Spawn(worldPosition);
        }
        
        public override void TakeHit()
        {
            _splatParticleFX.Play();
            GameEvent.Publish(new BlockDestroyedEventData(this));

            transform.DOKill();

            transform.DOScale(Vector3.zero, _blockSquishConfig.SquishDuration).SetEase(_blockSquishConfig.SquishEase)
            .SetDelay(_blockSquishConfig.SquishDelay)
            .OnComplete(Despawn);
        }

        private void SetColor()
        {
            BlockColorData color = _blockColorMapConfig.GetColor(_blockType);

            MaterialPropertySetter.SetBlockMaterialColorProperty(
            _renderer,
            color.baseColor,
            color.shadowColor,
            _ColorID,
            _ShadowColorID);
        }

        public void TakeImpact(Vector3 impactVelocity)
        {
            impactVelocity.y = 0;
            _wobbleBehaviour.TakeImpact(impactVelocity);
        }
    }
}