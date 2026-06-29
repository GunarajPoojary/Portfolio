using System;
using UnityEngine;

/// <summary>
/// Connects Inventory model with UI. 
/// Handles model events and routes UI actions back to the model.
/// </summary>
public class InventoryPresenter
{
    private readonly Inventory _model;
    private readonly UIInventory _view;

    public InventoryPresenter(
        int weaponCapacity,
        int armorCapacity,
        int resourceCapacity,
        UIInventory view)
    {
        _view = view;

        // Create model and initialize view slots
        _model = new Inventory(weaponCapacity, armorCapacity, resourceCapacity);
        _view.Init(weaponCapacity, armorCapacity, resourceCapacity);
    }

    /// <summary>
    /// Connects model → presenter and UI → presenter callbacks.
    /// </summary>
    public void Subscribe()
    {
        _model.OnItemUpdated += HandleItemUpdated;
        _view.OnRemoveItemRequested += HandleItemRemove;
    }

    /// <summary>
    /// Disconnects all event listeners.
    /// </summary>
    public void Unsubscribe()
    {
        _model.OnItemUpdated -= HandleItemUpdated;
        _view.OnRemoveItemRequested -= HandleItemRemove;
    }

    /// <summary>
    /// Attempts to add an item to the inventory model.
    /// </summary>
    public void AddItem(SOItemConfig config, int amount = 1) =>
        _model.TryAddItem(config, out _, amount);

    /// <summary>
    /// Updates UI whenever model data changes.
    /// </summary>
    private void HandleItemUpdated(int slotIndex, InventoryItem item, ItemType itemType, int itemCapacity) =>
        _view.UpdateItemSlot(slotIndex, itemType, item, itemCapacity);

    /// <summary>
    /// UI requests to remove an item; presenter forwards request to model.
    /// </summary>
    private void HandleItemRemove(int slot, ItemType type, int amount) =>
        _model.RemoveItem(slot, type, amount);
}