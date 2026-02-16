// Weight = 6
// S_Weight = 6
// Let DIM_Weight = (20× 15× 15) / 5,000
// if Weight > DIM_Weight then S_Weight = Weight
// else: S_Weight = DIM_Weight.
// -------------------------------------------------------------
// Here the result of DIM_Weight is = 0.9
// So final result is S_Weight =6

/**
 * Calculates shipping weight based on actual weight and dimensional weight
 * @param actualWeight - The actual weight of the item in kg/lb
 * @param length - Length dimension in cm/inch
 * @param width - Width dimension in cm/inch
 * @param height - Height dimension in cm/inch
 * @param divisor - Divisor for dimensional weight calculation (default: 5000 for cm/kg, use 139 for inch/lb)
 * @returns The shipping weight (greater of actual weight or dimensional weight)
 */
export function calculateShippingWeight(
  actualWeight: number,
  length: number,
  width: number,
  height: number,
  divisor: number = 5000
): number {
  // Calculate dimensional weight
  const dimensionalWeight = (length * width * height) / divisor;

  // Determine shipping weight (the greater of actual weight or dimensional weight)
  const shippingWeight = actualWeight > dimensionalWeight ? actualWeight : dimensionalWeight;

  return shippingWeight;
}

// Example usage:
// const weight = 6;
// const length = 20;
// const width = 15;
// const height = 15;
// const shippingWeight = calculateShippingWeight(weight, length, width, height);
// Result: 6 (since 6 > 0.9)