import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { BrowserRouter } from "react-router-dom";
import CreatePost from "../Components/CreatePost";
import usersReducer from "../Features/userSlice";

const store = configureStore({
  reducer: { users: usersReducer },
  preloadedState: { users: { user: { email: "test@test.com" } } },
});

describe("CreatePost Form Controls", () => {
  it("renders title input (TextBox)", () => {
    render(
      <Provider store={store}>
        <BrowserRouter>
          <CreatePost />
        </BrowserRouter>
      </Provider>
    );
    const titleInput = screen.getByRole("textbox", { name: /title/i });
    expect(titleInput).toBeInTheDocument();   // ✅ now works
  });

  it("renders description textarea (TextBox)", () => {
    render(
      <Provider store={store}>
        <BrowserRouter>
          <CreatePost />
        </BrowserRouter>
      </Provider>
    );
    const descTextarea = screen.getByRole("textbox", { name: /description/i });
    expect(descTextarea).toBeInTheDocument();
  });

  it("renders type dropdown (DropDown)", () => {
    render(
      <Provider store={store}>
        <BrowserRouter>
          <CreatePost />
        </BrowserRouter>
      </Provider>
    );
    const typeSelect = screen.getByRole("combobox", { name: /type/i });
    expect(typeSelect).toBeInTheDocument();
  });

  it("renders 3 work location radio buttons (Radio)", () => {
    render(
      <Provider store={store}>
        <BrowserRouter>
          <CreatePost />
        </BrowserRouter>
      </Provider>
    );
    const radios = screen.getAllByRole("radio");
    expect(radios.length).toBe(3);
  });
});