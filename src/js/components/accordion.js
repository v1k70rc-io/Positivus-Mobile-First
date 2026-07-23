export const initAccordion = () => {
  const buttons = document.querySelectorAll('[data-js="process-button"]');
  const steps = document.querySelectorAll('[data-js="process-step"]');

  if (!buttons.length) {
    return;
  }

  const openStep = () => {
    button.forEach((button) => {
      button.setAtr;
    });
  };

  const closeStep = () => {};

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const currentStep = button.closest(".process__step");
      const isCurrentOpen = currentStep.classList.contains("is-open");
      const content = currentStep.querySelector(".process__content");

      steps.forEach((step) => {
        step.classList.remove("is-open");
        button.setAttribute("aria-expanded", "false");
        content.setAttribute("aria-hidden", "true");
      });

      if (!isCurrentOpen) {
        currentStep.classList.add("is-open");
        button.setAttribute("aria-expanded", "true");
        content.setAttribute("aria-hidden", "false");
      }
    });
  });
};
