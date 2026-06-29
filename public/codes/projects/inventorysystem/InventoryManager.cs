using UnityEngine;

/// <summary>
/// MonoBehaviour entry point for the Inventory system.
/// Holds capacities and connects model/presenter with UI.
/// </summary>
public class InventoryManager : MonoBehaviour
{
    [Header("Inventory Settings")]
    [SerializeField] private int _weaponsCap = 40;
    [SerializeField] private int _armorsCap = 40;
    [SerializeField] private int _resourceItemsCap = 40;

    [Header("UI References")]
    [SerializeField] private UIInventory _uiInventory;

    private InventoryPresenter _presenter;

    private void Awake() => InitInventory();

    private void OnEnable() => SubscribeToEvents();
    private void OnDisable() => UnsubscribeFromEvents();

    private void InitInventory()
    {
        // Presenter creates model internally and binds it to the UI
        _presenter = new InventoryPresenter(
            _weaponsCap,
            _armorsCap,
            _resourceItemsCap,
            _uiInventory
        );
    }

    private void SubscribeToEvents()
    {
        _presenter.Subscribe();
        GameEvents.OnBuyItem += AddItem;
    }

    private void UnsubscribeFromEvents()
    {
        _presenter.Unsubscribe();
        GameEvents.OnBuyItem -= AddItem;
    }

    /// <summary>
    /// Called from shop system to add items to player inventory.
    /// </summary>
    private void AddItem(SOItemConfig config, int quantity) =>
        _presenter.AddItem(config, quantity);
}