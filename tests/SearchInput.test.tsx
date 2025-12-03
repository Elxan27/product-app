import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import SearchInput from "@/app/components/SearchInput";

describe("SearchInput", () => {
  test("calls onSearch with typed value after debounce", () => {
    jest.useFakeTimers(); 

    const onSearch = jest.fn();

    render(<SearchInput onSearch={onSearch} />);

    const input = screen.getByPlaceholderText(/search products/i);

    fireEvent.change(input, { target: { value: "bag" } });

    // advance time by 400ms to trigger the effect
    jest.advanceTimersByTime(400);

    expect(onSearch).toHaveBeenCalledWith("bag");
  });
});
