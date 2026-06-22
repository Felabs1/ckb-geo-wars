import React from "react";
import { render, screen } from "@testing-library/react";
import { LayoutProvider } from "./layoutProvider";
import App from "./App";

test("renders game title", () => {
  render(
    <LayoutProvider>
      <App />
    </LayoutProvider>
  );
  expect(screen.getByText(/CKB GEO-WARS/i)).toBeInTheDocument();
});
