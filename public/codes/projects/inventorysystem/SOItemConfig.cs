using UnityEngine;

public enum ItemType
{
    None,
    Weapon,
    Armor,
    Resource
}

/// <summary>
/// Centralized configuration file for Item/inventory Item
/// </summary>
[CreateAssetMenu(fileName = "New Item", menuName = "Inventory/Item Configuration")]
public class SOItemConfig : ScriptableObject
{
    [field: SerializeField] public string ItemName { get; private set; }
    [field: TextArea(2, 3)][field: SerializeField] public string ItemDescription { get; private set; }
    [field: SerializeField] public ItemType Type { get; private set; }
    [field: SerializeField] public Sprite SlotIcon { get; private set; }                    // Icon shown in the inventory slot grid
    [field: SerializeField] public Sprite OverviewIcon { get; private set; }                // Icon shown in the item overview panel
    [field: SerializeField, Range(1, 99)] public int MaxStack { get; private set; } = 1;

    public bool IsStackable => Type == ItemType.Resource;

    private void OnValidate()
    {
        // Ensure weapons and armors never become stackable.
        if (Type == ItemType.Weapon || Type == ItemType.Armor)
        {
            MaxStack = 1;
        }
    }
}