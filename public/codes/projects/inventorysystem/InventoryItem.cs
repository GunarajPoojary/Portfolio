using System;
using UnityEngine;

[Serializable]
public class InventoryItem
{
    private SOItemConfig _config;
    private readonly ItemStack _stack = new ItemStack();

    public bool IsEmpty => _config == null;
    public SOItemConfig ItemConfig => _config;

    public ItemType ItemType => _config != null ? _config.Type : ItemType.None;

    // If item is stackable, report stack size; otherwise each item counts as 1
    public int Quantity => (_config != null && _config.IsStackable) 
        ? _stack.CurrentStackSize 
        : (_config != null ? 1 : 0);

    public string DisplayName => _config != null ? _config.ItemName : "";
    public string Description => _config != null ? _config.ItemDescription : "";
    public Sprite OverviewIcon => _config != null ? _config.OverviewIcon : null;

    /// <summary>
    /// Assigns new item data and resets stack information.
    /// </summary>
    public void Init(SOItemConfig config)
    {
        _config = config;
        _stack.ClearStack();

        if (_config.IsStackable)
            _stack.SetMaxStack(config.MaxStack);
    }

    /// <summary>
    /// Updates maximum allowed stack size for this item.
    /// </summary>
    public void SetMaxStack(int maxStack)
    {
        if (_config != null && _config.IsStackable)
            _stack.SetMaxStack(maxStack);
    }

    /// <summary>
    /// Adds quantity and returns the amount actually added.
    /// </summary>
    public int AddQuantity(int amount)
    {
        if (_config == null || !_config.IsStackable)
            throw new InvalidOperationException("Can't add stack");

        return _stack.AddToStack(amount);
    }

    /// <summary>
    /// Removes quantity. Returns true if item ran out and slot should clear.
    /// </summary>
    public bool RemoveQuantity(int amount)
    {
        if (_config == null || !_config.IsStackable)
            throw new InvalidOperationException("Can't remove stack");

        if (_stack.RemoveFromStack(amount))
        {
            Clear();
            return true;
        }

        return false;
    }

    /// <summary>
    /// Clears item configuration and stack data.
    /// </summary>
    public void Clear()
    {
        _config = null;
        _stack.ClearStack();
    }

    /// <summary>
    /// Deep-copies item data from another inventory item.
    /// </summary>
    public void CopyFrom(InventoryItem other)
    {
        if (other.IsEmpty)
        {
            Clear();
            return;
        }

        _config = other._config;

        if (_config.IsStackable)
        {
            _stack.SetMaxStack(other._stack.MaxStack);
            _stack.ClearStack();
            _stack.AddToStack(other.Quantity);
        }
        else
        {
            _stack.ClearStack();
        }
    }
}