using UnityEngine;
using UnityEngine.UI;
using UnityEngine.EventSystems;
using System;
using TMPro;

/// <summary>
/// Represents a single slot inside the inventory grid.
/// Handles click selection, icon display, and quantity.
/// </summary>
[RequireComponent(typeof(UITweenButton))]
public class UIInventoryItemSlot : MonoBehaviour, IPointerClickHandler
{
    [SerializeField] private GameObject _occupiedSlot;  // Visual root for filled slot
    [SerializeField] private GameObject _emptySlot;     // Visual root for empty slot
    [SerializeField] private Image _iconImage;
    [SerializeField] private TMP_Text _quantityText;

    [SerializeField] private UITweenButton _tweenButton;
    private int _slotIndex;
    private InventoryItem _item;

    public InventoryItem Item => _item;
    public bool IsEmpty => _item == null || _item.IsEmpty;

    public event Action<int, InventoryItem> OnItemSelected;

    /// <summary>
    /// Called by UIInventory whenever a slot needs updating.
    /// </summary>
    public void SetItem(int slotIndex, InventoryItem item)
    {
        _slotIndex = slotIndex;
        _item = item;

        if (!IsEmpty)
        {
            // Show item visuals
            _iconImage.sprite = item.ItemConfig.OverviewIcon;
            _quantityText.text = "+" + item.Quantity;

            _emptySlot.SetActive(false);
            _occupiedSlot.SetActive(true);
        }
        else
        {
            // Show empty slot visuals
            _occupiedSlot.SetActive(false);
            _emptySlot.SetActive(true);
        }
    }

    public void OnPointerClick(PointerEventData e)
    {
        if (IsEmpty)
            return;

        _tweenButton.Select();

        OnItemSelected?.Invoke(_slotIndex, _item);
    }

    /// <summary>
    /// Reset slot to normal scale when another slot is selected.
    /// </summary>
    public void ResetScale()
    {
        if (_tweenButton == null) return;
        
        _tweenButton.Deselect();
    }
}