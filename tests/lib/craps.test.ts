import { simulateCraps } from "@/lib/craps";

describe("Given the simulateCraps function", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  function mockRandomSequence(values: number[]) {
    let index = 0;

    jest.spyOn(Math, "random").mockImplementation(() => {
      const value = values[index];

      if (value === undefined) {
        throw new Error("Not enough mocked random values provided.");
      }

      index++;
      return value;
    });
  }

  it("returns an immediate loss when the first roll is 2", () => {
    // Arrange
    // 1 + 1 = 2
    mockRandomSequence([0, 0]);

    // Act
    const result = simulateCraps(1);

    // Assert
    expect(result).toEqual({
      totalGames: 1,
      averageRollsPerGame: 1,
      highestNumberOfRolls: 1,
      lowestNumberOfRolls: 1,
      mostCommonRoll: 2,
      averageWinningPercentage: 0,
      numberOfWins: 0,
      numberOfLosses: 1,
    });
  });

  it("returns an immediate win when the first roll is 7", () => {
    // Arrange
    // 1 + 6 = 7
    mockRandomSequence([0, 0.84]);

    // Act
    const result = simulateCraps(1);

    // Assert
    expect(result).toEqual({
      totalGames: 1,
      averageRollsPerGame: 1,
      highestNumberOfRolls: 1,
      lowestNumberOfRolls: 1,
      mostCommonRoll: 7,
      averageWinningPercentage: 100,
      numberOfWins: 1,
      numberOfLosses: 0,
    });
  });

  it("wins when the point is rolled again", () => {
    // Arrange
    // First roll: 4 + 1 = 5 (point)
    // Next roll: 2 + 2 = 4
    // Next roll: 4 + 1 = 5 (win)
    mockRandomSequence([0.51, 0, 0.2, 0.2, 0.51, 0]);

    // Act
    const result = simulateCraps(1);

    // Assert
    expect(result).toEqual({
      totalGames: 1,
      averageRollsPerGame: 3,
      highestNumberOfRolls: 3,
      lowestNumberOfRolls: 3,
      mostCommonRoll: 5,
      averageWinningPercentage: 100,
      numberOfWins: 1,
      numberOfLosses: 0,
    });
  });

  it("loses when a 7 is rolled before the point", () => {
    // Arrange
    // First roll: 3 + 5 = 8 (point)
    // Next roll: 2 + 2 = 4
    // Next roll: 1 + 6 = 7 (loss)
    mockRandomSequence([0.34, 0.67, 0.2, 0.2, 0, 0.84]);

    // Act
    const result = simulateCraps(1);

    // Assert
    expect(result).toEqual({
      totalGames: 1,
      averageRollsPerGame: 3,
      highestNumberOfRolls: 3,
      lowestNumberOfRolls: 3,
      mostCommonRoll: 4,
      averageWinningPercentage: 0,
      numberOfWins: 0,
      numberOfLosses: 1,
    });
  });

  it("aggregates results correctly across multiple games", () => {
    // Arrange
    // Game 1: 1 + 1 = 2 -> immediate loss
    // Game 2: 1 + 6 = 7 -> immediate win
    // Game 3: 4 + 1 = 5 (point), 2 + 2 = 4, 4 + 1 = 5 -> win
    // Game 4: 3 + 5 = 8 (point), 2 + 2 = 4, 1 + 6 = 7 -> loss
    mockRandomSequence([
      0, 0, 0, 0.84, 0.51, 0, 0.2, 0.2, 0.51, 0, 0.34, 0.67, 0.2, 0.2, 0, 0.84,
    ]);

    // Act
    const result = simulateCraps(4);

    // Assert
    expect(result).toEqual({
      totalGames: 4,
      averageRollsPerGame: 2,
      highestNumberOfRolls: 3,
      lowestNumberOfRolls: 1,
      mostCommonRoll: 4,
      averageWinningPercentage: 50,
      numberOfWins: 2,
      numberOfLosses: 2,
    });
  });
});
