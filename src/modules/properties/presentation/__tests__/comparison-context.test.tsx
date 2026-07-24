import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { mockProperties } from "@/mocks/properties";
import { ComparisonProvider, useComparison } from "@/modules/properties/presentation/comparison-context";

function Harness() {
  const { selectedProperties, isCompared, toggleCompare, maxReached } = useComparison();

  return <div>
    <p data-testid="selected-count">{selectedProperties.length}</p>
    {mockProperties.slice(0, 4).map((property) => <button key={property.id} type="button" disabled={!isCompared(property.id) && maxReached} onClick={() => toggleCompare(property)}>{property.title}</button>)}
  </div>;
}

describe("ComparisonProvider", () => {
  it("shares a maximum of three selected properties", async () => {
    const user = userEvent.setup();

    render(<ComparisonProvider><Harness /></ComparisonProvider>);

    const buttons = screen.getAllByRole("button");
    await user.click(buttons[0]);
    await user.click(buttons[1]);
    await user.click(buttons[2]);

    expect(screen.getByTestId("selected-count")).toHaveTextContent("3");
    expect(buttons[3]).toBeDisabled();
  });
});
