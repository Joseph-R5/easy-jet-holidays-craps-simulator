import { render, screen } from "@testing-library/react";
import Results from "@/components/Results";

describe("Given Results component", () => {
  it("renders the simulation results", () => {
    // Arrange
    const results = {
      totalGames: 1000,
      averageRollsPerGame: 3.25,
      highestNumberOfRolls: 12,
      lowestNumberOfRolls: 1,
      mostCommonRoll: 7,
      averageWinningPercentage: 49.8,
      numberOfWins: 498,
      numberOfLosses: 502,
    };

    // Act
    render(<Results results={results} />);

    // Assert
    expect(screen.getByText(/total games/i)).toBeInTheDocument();
    expect(screen.getByText(/1,000/)).toBeInTheDocument();
    expect(screen.getByText(/49.80%/i)).toBeInTheDocument();
  });
});
