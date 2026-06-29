using UnityEngine;

/// <summary>
/// A small helper class that handles stack size logic.
/// </summary>
public class ItemStack
{
    public int MaxStack { get; private set; }
    public int CurrentStackSize { get; private set; } = 0;

    /// <summary>
    /// Sets max stack size. Ensures a minimum of 1.
    /// </summary>
    public void SetMaxStack(int maxStack)
        => MaxStack = Mathf.Max(1, maxStack);

    /// <summary>
    /// Attempts to add `amount` items to the stack.
    /// Returns the leftover amount that could NOT be added.
    /// </summary>
    public int AddToStack(int amount)
    {
        if (amount <= 0) return 0;

        int spaceLeft = MaxStack - CurrentStackSize;
        int addAmount = Mathf.Min(amount, spaceLeft);

        CurrentStackSize += addAmount;

        // Return leftover
        return amount - addAmount;
    }

    /// <summary>
    /// Removes `amount` from the stack.
    /// Returns true if the stack becomes empty.
    /// </summary>
    public bool RemoveFromStack(int amount)
    {
        if (amount <= 0)
            throw new System.Exception("Invalid Amount");

        CurrentStackSize -= Mathf.Min(amount, CurrentStackSize);

        return CurrentStackSize == 0;
    }

    /// <summary>
    /// Clears the stack completely (sets size to 0).
    /// </summary>
    public void ClearStack()
        => CurrentStackSize = 0;
}