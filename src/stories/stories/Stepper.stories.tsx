import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { FaClipboardCheck, FaCreditCard, FaRocket, FaUser } from "react-icons/fa6";
import { Button, Stepper, type StepItem } from "../../components/ui";

const meta: Meta<typeof Stepper> = {
  title: "Components/Stepper",
  component: Stepper,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    orientation: {
      control: "select",
      options: ["horizontal", "vertical"],
    },
    variant: {
      control: "select",
      options: ["numbered", "icon", "bullet", "none"],
    },
    connectorStyle: {
      control: "select",
      options: ["line", "dotted"],
    },
    color: {
      control: "select",
      options: ["primary", "secondary", "success", "warning", "danger", "default"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    showConnector: {
      control: "boolean",
    },
    showFullConnector: {
      control: "boolean",
    },
    allowStepClick: {
      control: "boolean",
    },
    onlyCompletedClickable: {
      control: "boolean",
    },
    activeStep: {
      control: { type: "number", min: 0, max: 3 },
    },
    steps: {
      control: false,
    },
  },
};

export default meta;
type Story = StoryObj<typeof Stepper>;

const baseSteps: StepItem[] = [
  { title: "Account", description: "Create your account" },
  { title: "Profile", description: "Personal details" },
  { title: "Billing", description: "Payment method" },
  { title: "Review", description: "Confirm & launch" },
];

const iconSteps: StepItem[] = [
  { title: "Account", description: "Create your account", icon: <FaUser /> },
  { title: "Billing", description: "Payment method", icon: <FaCreditCard /> },
  { title: "Review", description: "Verify details", icon: <FaClipboardCheck /> },
  { title: "Launch", description: "Go live", icon: <FaRocket /> },
];

export const Default: Story = {
  args: {
    steps: baseSteps,
    activeStep: 1,
    showConnector: true,
    variant: "numbered",
    orientation: "horizontal",
    color: "primary",
    size: "md",
  },
  render: (args) => {
    const [activeStep, setActiveStep] = useState(args.activeStep ?? 1);
    return (
      <div className="flex flex-col gap-6 w-[640px]">
        <Stepper
          {...args}
          activeStep={activeStep}
          onStepChange={setActiveStep}
        />
        <div className="flex justify-between">
          <Button
            size="sm"
            variant="flat"
            disabled={activeStep <= 0}
            onClick={() => setActiveStep((prev) => Math.max(0, prev - 1))}
          >
            Previous
          </Button>
          <Button
            size="sm"
            color={args.color === "default" ? "primary" : args.color}
            disabled={activeStep >= baseSteps.length - 1}
            onClick={() => setActiveStep((prev) => Math.min(baseSteps.length - 1, prev + 1))}
          >
            Next
          </Button>
        </div>
      </div>
    );
  },
};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-col gap-8 w-[640px]">
      <div>
        <span className="text-xs font-semibold text-neutral-500 block mb-2">Numbered</span>
        <Stepper steps={baseSteps} activeStep={1} variant="numbered" showConnector />
      </div>
      <div>
        <span className="text-xs font-semibold text-neutral-500 block mb-2">Icon</span>
        <Stepper steps={iconSteps} activeStep={1} variant="icon" showConnector />
      </div>
      <div>
        <span className="text-xs font-semibold text-neutral-500 block mb-2">Bullet</span>
        <Stepper steps={baseSteps} activeStep={1} variant="bullet" showConnector />
      </div>
      <div>
        <span className="text-xs font-semibold text-neutral-500 block mb-2">None</span>
        <Stepper steps={baseSteps} activeStep={1} variant="none" showConnector />
      </div>
    </div>
  ),
};

export const Vertical: Story = {
  render: () => (
    <div className="w-[360px]">
      <Stepper
        steps={baseSteps}
        activeStep={1}
        orientation="vertical"
        showConnector
      />
    </div>
  ),
};

export const Colors: Story = {
  render: () => {
    const colors = ["primary", "secondary", "success", "warning", "danger", "default"] as const;
    return (
      <div className="flex flex-col gap-6 w-[640px]">
        {colors.map((color) => (
          <div key={color}>
            <span className="text-xs font-semibold text-neutral-500 capitalize block mb-2">
              {color}
            </span>
            <Stepper steps={baseSteps} activeStep={1} color={color} showConnector />
          </div>
        ))}
      </div>
    );
  },
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-8 w-[640px]">
      <div>
        <span className="text-xs font-semibold text-neutral-500 block mb-2">Small (sm)</span>
        <Stepper steps={baseSteps} activeStep={1} size="sm" showConnector />
      </div>
      <div>
        <span className="text-xs font-semibold text-neutral-500 block mb-2">Medium (md)</span>
        <Stepper steps={baseSteps} activeStep={1} size="md" showConnector />
      </div>
      <div>
        <span className="text-xs font-semibold text-neutral-500 block mb-2">Large (lg)</span>
        <Stepper steps={baseSteps} activeStep={1} size="lg" showConnector />
      </div>
    </div>
  ),
};

export const Connectors: Story = {
  render: () => (
    <div className="flex flex-col gap-8 w-[640px]">
      <div>
        <span className="text-xs font-semibold text-neutral-500 block mb-2">Line Connector</span>
        <Stepper steps={baseSteps} activeStep={2} showConnector connectorStyle="line" />
      </div>
      <div>
        <span className="text-xs font-semibold text-neutral-500 block mb-2">Dotted Connector</span>
        <Stepper steps={baseSteps} activeStep={2} showConnector connectorStyle="dotted" />
      </div>
      <div>
        <span className="text-xs font-semibold text-neutral-500 block mb-2">Full Connector</span>
        <Stepper steps={baseSteps} activeStep={1} showFullConnector />
      </div>
    </div>
  ),
};

export const States: Story = {
  render: () => {
    const stateSteps: StepItem[] = [
      { title: "Completed", description: "Step finished" },
      { title: "Error", description: "Validation failed" },
      { title: "Optional", description: "Can be skipped", isOptional: true },
      { title: "Disabled", description: "Not available", isDisabled: true },
    ];
    return (
      <div className="w-[640px]">
        <Stepper
          steps={stateSteps}
          activeStep={2}
          completedSteps={[0]}
          errorSteps={[1]}
          showConnector
        />
      </div>
    );
  },
};
