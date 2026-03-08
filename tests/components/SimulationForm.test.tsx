import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SimulationForm from "@/components/SimulationForm";

describe("Given SimulationForm component", () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  it("disables the submit button when the input is invalid", () => {
    // Arrange
    const onResults = jest.fn();

    // Act
    render(<SimulationForm onResults={onResults} />);

    // Assert
    expect(screen.getByRole("button", { name: /simulate/i })).toBeDisabled();
  });

  it("enables the submit button when the input is valid", async () => {
    // Arrange
    const user = userEvent.setup();
    const onResults = jest.fn();

    render(<SimulationForm onResults={onResults} />);

    // Act
    await user.type(screen.getByLabelText(/number of games/i), "10");

    // Assert
    expect(screen.getByRole("button", { name: /simulate/i })).toBeEnabled();
  });

  it("calls onResults when the request succeeds", async () => {
    // Arrange
    const user = userEvent.setup();
    const onResults = jest.fn();

    const mockResults = {
      totalGames: 10,
      averageRollsPerGame: 2,
      highestNumberOfRolls: 3,
      lowestNumberOfRolls: 1,
      mostCommonRoll: 7,
      averageWinningPercentage: 50,
      numberOfWins: 5,
      numberOfLosses: 5,
    };

    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => mockResults,
    } as Response);

    render(<SimulationForm onResults={onResults} />);

    // Act
    await user.type(screen.getByLabelText(/number of games/i), "10");
    await user.click(screen.getByRole("button", { name: /simulate/i }));

    // Assert
    await waitFor(() => {
      expect(onResults).toHaveBeenCalledWith(mockResults);
    });
  });

  it("shows an error message when the request fails", async () => {
    // Arrange
    const user = userEvent.setup();
    const onResults = jest.fn();

    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
      json: async () => ({
        error: "Simulation took too long. Try fewer games.",
      }),
    } as Response);

    render(<SimulationForm onResults={onResults} />);

    // Act
    await user.type(screen.getByLabelText(/number of games/i), "10");
    await user.click(screen.getByRole("button", { name: /simulate/i }));

    // Assert
    expect(
      await screen.findByText(
        /Failed to run simulation. Try using a smaller number of games./i,
      ),
    ).toBeInTheDocument();
  });
});
