import Login from "../../src/components/login.jsx";

const meta = {
  title: "Components/Login",
  component: Login,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
};

export default meta;

export const Default = {
  args: {
    onSubmit: async (payload) => {
      console.log("Storybook login payload:", payload);
    },
  },
};

export const WithMockSubmitDelay = {
  args: {
    onSubmit: async (payload) => {
      console.log("Storybook login payload:", payload);
      await new Promise((resolve) => setTimeout(resolve, 1200));
    },
  },
};
