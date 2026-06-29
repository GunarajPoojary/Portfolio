using System;
using System.Collections.Generic;
using System.Text;
using DG.Tweening;
using TMPro;
using UnityEngine;
using UnityEngine.UI;

/// <summary>
/// Handles the entire inventory UI: tabs, item grids, overview panel,
/// quantity selector, and responding to presenter updates.
/// This is the "View" part of the MVP architecture.
/// </summary>
public class UIInventory : MonoBehaviour
{
    [SerializeField] private Canvas _canvas;                                // Shown/hidden instead of disabling GameObject
    [SerializeField] private UIInventoryItemSlot _slotPrefab;
    [SerializeField] private GameObject _itemOverviewPanel;                 // Panel that shows details of item such as name, description, etc.

    [Header("Tabs")]
    [SerializeField] private InventoryTabButton[] _itemTabs;
    [SerializeField] private TMP_Text _itemTabText;

    [Header("Containers (Grid Parents)")]
    [SerializeField] private RectTransform _weaponsContainer;
    [SerializeField] private RectTransform _armorsContainer;
    [SerializeField] private RectTransform _resourceItemsContainer;

    [Header("Overview UI")]
    [SerializeField] private TMP_Text _titleText;
    [SerializeField] private TMP_Text _descriptionText;
    [SerializeField] private TMP_Text _itemsCapacityText;
    [SerializeField] private Image _icon;

    [Header("Remove Quantity UI")]
    [SerializeField] private TMP_Text _quantityText;
    [SerializeField] private Button _plusButton;
    [SerializeField] private Button _minusButton;
    [SerializeField] private Button _sellButton;

    // Event raised when user clicks the "Sell" button
    public event Action<int, ItemType, int> OnRemoveItemRequested;

    private List<UIInventoryItemSlot> _weaponSlots;
    private List<UIInventoryItemSlot> _armorSlots;
    private List<UIInventoryItemSlot> _resourceSlots;

    private ItemType _selectedType;
    private int _selectedSlot;

    private int _weaponsCount;
    private int _armorsCount;
    private int _resourcesCount;

    private int _weaponsCapacity;
    private int _armorsCapacity;
    private int _resourcesCapacity;

    private int _currentRemoveQuantity = 1;
    private int _currentMaxQuantity = 1;

    private readonly StringBuilder _stringBuilder = new StringBuilder();

    private void Awake()
    {
        // Inventory is hidden by default
        ToggleCanvas(false);
    }

    private void OnEnable() => RegisterCallbacks();
    private void OnDisable() => UnregisterCallbacks();

    private void OnDestroy()
    {
        // Safe cleanup for event subscriptions
        if (_weaponSlots != null) UnregisterItemSelectedCallbackFrom(_weaponSlots);
        if (_armorSlots != null) UnregisterItemSelectedCallbackFrom(_armorSlots);
        if (_resourceSlots != null) UnregisterItemSelectedCallbackFrom(_resourceSlots);
    }

    /// <summary>
    /// Creates slot grids based on capacity provided by the presenter.
    /// </summary>
    public void Init(int weaponCapacity, int armorCapacity, int resourceCapacity)
    {
        _weaponsCapacity = weaponCapacity;
        _armorsCapacity = armorCapacity;
        _resourcesCapacity = resourceCapacity;

        // Ensure lists are fresh
        _weaponSlots = CreateSlots(_weaponsCapacity, _weaponsContainer);
        _armorSlots = CreateSlots(_armorsCapacity, _armorsContainer);
        _resourceSlots = CreateSlots(_resourcesCapacity, _resourceItemsContainer);

        _itemOverviewPanel.SetActive(false);
        _selectedSlot = -1;

        // Select default tab (Weapons)
        if (_itemTabs.Length > 0)
            HandleTabSelection(ItemType.Weapon);
    }

    private void RegisterCallbacks()
    {
        _sellButton.onClick.AddListener(RequestSlotRemove);
        _plusButton.onClick.AddListener(IncreaseQuantity);
        _minusButton.onClick.AddListener(DecreaseQuantity);

        // Listen for tab switching
        foreach (InventoryTabButton tab in _itemTabs)
            tab.OnSelectTab += HandleTabSelection;
    }

    private void UnregisterCallbacks()
    {
        _sellButton.onClick.RemoveListener(RequestSlotRemove);
        _plusButton.onClick.RemoveListener(IncreaseQuantity);
        _minusButton.onClick.RemoveListener(DecreaseQuantity);

        foreach (InventoryTabButton tab in _itemTabs)
            tab.OnSelectTab -= HandleTabSelection;
    }

    private void UnregisterItemSelectedCallbackFrom(List<UIInventoryItemSlot> items)
    {
        if (items == null) return;

        for (int i = 0; i < items.Count; i++)
        {
            if (items[i] != null)
                items[i].OnItemSelected -= HandleSelection;
        }
    }

    /// <summary>
    /// Avoids unnecessary Canvas rebuilds
    /// </summary>
    /// <param name="toggle"></param>
    private void ToggleCanvas(bool toggle) => _canvas.enabled = toggle;

    /// <summary>
    /// Triggered by tab buttons (Weapons / Armors / Resources)
    /// </summary>
    private void HandleTabSelection(ItemType type)
    {
        // Update displayed capacity counter
        switch (type)
        {
            case ItemType.Weapon: SetItemCapacity(_weaponsCount, _weaponsCapacity); break;
            case ItemType.Armor: SetItemCapacity(_armorsCount, _armorsCapacity); break;
            case ItemType.Resource: SetItemCapacity(_resourcesCount, _resourcesCapacity); break;
        }

        _stringBuilder.Clear();
        _stringBuilder.Append(type);
        _stringBuilder.Append("s");

        _itemTabText.text = _stringBuilder.ToString();
        _selectedType = type;
        _selectedSlot = -1;

        _itemOverviewPanel.SetActive(false);

        // Always Select first non-empty slot when Inventory opened or switching Tabs
        SelectFirstOccupiedSlotIn(type);
    }

    /// <summary>
    /// Creates a list of empty slot UI prefabs.
    /// </summary>
    private List<UIInventoryItemSlot> CreateSlots(int capacity, RectTransform parent)
    {
        List<UIInventoryItemSlot> items = new List<UIInventoryItemSlot>(capacity);

        for (int i = 0; i < capacity; i++)
        {
            UIInventoryItemSlot slot = Instantiate(_slotPrefab, parent);
            slot.OnItemSelected += HandleSelection;
            items.Add(slot);
        }

        return items;
    }

    /// <summary>
    /// Called when user clicks on an inventory slot.
    /// Highlights slot and updates overview panel.
    /// </summary>
    private void HandleSelection(int index, InventoryItem item)
    {
        if (item == null || item.IsEmpty)
            return;

        // Reset scale on all slots (defensive checks)
        if (_weaponSlots != null) foreach (UIInventoryItemSlot slot in _weaponSlots) slot.ResetScale();
        if (_armorSlots != null) foreach (UIInventoryItemSlot slot in _armorSlots) slot.ResetScale();
        if (_resourceSlots != null) foreach (UIInventoryItemSlot slot in _resourceSlots) slot.ResetScale();

        _selectedSlot = index;
        _selectedType = item.ItemType;

        // Visual feedback: scale up selected slot safely
        var list = GetSlotList(_selectedType);
        if (list != null && _selectedSlot >= 0 && _selectedSlot < list.Count)
        {
            // Use DOTween directly on transform only as a fallback
            var target = list[_selectedSlot];
            if (target != null)
                target.transform.DOScale(1.15f, 0.15f).SetEase(Ease.OutQuad);
        }

        // Update detail panel
        _itemOverviewPanel.SetActive(true);
        _titleText.text = item.DisplayName;
        _descriptionText.text = item.Description;
        _icon.sprite = item.OverviewIcon;

        // Update quantity selector
        _currentMaxQuantity = item.Quantity;
        _currentRemoveQuantity = 1;
        UpdateQuantityText();
    }

    /// <summary> Returns correct slot list based on item type. 
    /// </summary>
    private List<UIInventoryItemSlot> GetSlotList(ItemType type)
    {
        return type switch
        {
            ItemType.Weapon => _weaponSlots,
            ItemType.Armor => _armorSlots,
            ItemType.Resource => _resourceSlots,
            _ => null
        };
    }

    /// <summary>
    /// Highlights and selects first non-empty slot inside selected category.
    /// </summary>
    private void SelectFirstOccupiedSlotIn(ItemType type)
    {
        List<UIInventoryItemSlot> list = GetSlotList(type);
        if (list == null) return;

        // Clear previous selection visuals
        if (_weaponSlots != null) foreach (var s in _weaponSlots) s.ResetScale();
        if (_armorSlots != null) foreach (var s in _armorSlots) s.ResetScale();
        if (_resourceSlots != null) foreach (var s in _resourceSlots) s.ResetScale();

        _selectedSlot = -1;

        for (int i = 0; i < list.Count; i++)
        {
            if (!list[i].IsEmpty)
            {
                HandleSelection(i, list[i].Item);
                return;
            }
        }

        // No items in this category
        _itemOverviewPanel.SetActive(false);
    }

    private void UpdateQuantityText() =>
        _quantityText.text = _currentRemoveQuantity.ToString();

    private void IncreaseQuantity()
    {
        _currentRemoveQuantity = Mathf.Clamp(_currentRemoveQuantity + 1, 1, _currentMaxQuantity);
        UpdateQuantityText();
    }

    private void DecreaseQuantity()
    {
        _currentRemoveQuantity = Mathf.Clamp(_currentRemoveQuantity - 1, 1, _currentMaxQuantity);
        UpdateQuantityText();
    }

    private void RequestSlotRemove()
    {
        // Notify presenter that user wants to remove/sell an item
        OnRemoveItemRequested?.Invoke(_selectedSlot, _selectedType, _currentRemoveQuantity);
    }

    /// <summary>
    /// Called by presenter whenever the model updates a slot.
    /// This syncs UI with the latest inventory state.
    /// </summary>
    public void UpdateItemSlot(int index, ItemType itemType, InventoryItem item, int itemCapacity)
    {
        List<UIInventoryItemSlot> list = GetSlotList(itemType);
        if (list == null)
            return;

        // Guard against invalid indices to prevent ArgumentOutOfRangeException
        if (index < 0 || index >= list.Count)
        {
            Debug.LogWarning($"UIInventory.UpdateItemSlot - invalid index {index} for {itemType} (list.count={list.Count})");
            return;
        }

        // Apply item to UI slot
        list[index].SetItem(index, item);

        // Update capacity counters
        switch (itemType)
        {
            case ItemType.Weapon:
                _weaponsCount = itemCapacity;
                SetItemCapacity(itemCapacity, _weaponsCapacity);
                break;

            case ItemType.Armor:
                _armorsCount = itemCapacity;
                SetItemCapacity(itemCapacity, _armorsCapacity);
                break;

            case ItemType.Resource:
                _resourcesCount = itemCapacity;
                SetItemCapacity(itemCapacity, _resourcesCapacity);
                break;
        }

        // If user is not viewing this category, we don't need to update selection/overview
        if (_selectedType != itemType)
            return;

        // If current selection is out of range or has become empty, clear it and pick a new one
        if (_selectedSlot < 0 || _selectedSlot >= list.Count || list[_selectedSlot].IsEmpty)
        {
            // If previously selected slot still exists in list, make sure it's visually deselected
            if (_selectedSlot >= 0 && _selectedSlot < list.Count)
            {
                list[_selectedSlot].ResetScale();
            }

            _selectedSlot = -1;
            SelectFirstOccupiedSlotIn(itemType);
            return;
        }

        // Otherwise update the currently selected details (in case quantity changed)
        InventoryItem selectedItem = list[_selectedSlot].Item;
        if (selectedItem != null && !selectedItem.IsEmpty)
        {
            _currentRemoveQuantity = 1;
            _currentMaxQuantity = selectedItem.Quantity;
            UpdateQuantityText();

            _titleText.text = selectedItem.DisplayName;
            _descriptionText.text = selectedItem.Description;
            _icon.sprite = selectedItem.OverviewIcon;

            _itemOverviewPanel.SetActive(true);
        }
    }

    /// <summary>
    /// Updates "3/40", "12/40" text on top of tab UI.
    /// </summary>
    private void SetItemCapacity(int itemCapacity, int maxCapacity)
    {
        _stringBuilder.Clear();
        _stringBuilder.Append(itemCapacity);
        _stringBuilder.Append("/");
        _stringBuilder.Append(maxCapacity);

        _itemsCapacityText.text = _stringBuilder.ToString();
    }
}