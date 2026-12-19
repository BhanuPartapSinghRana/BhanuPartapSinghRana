// Each preview also works as a direct image link without JavaScript.
const preview = document.querySelector("dialog");
if (typeof preview.showModal === "function") {
  const image = preview.querySelector("img");
  const title = document.querySelector("#preview-title");
  const original = document.querySelector("#original");
  const descriptions = {
    CloudScale: "Sample request volume, service health and latency in the CloudScale dashboard.",
    CloudDeploy: "CloudDeploy release history, API traffic and service health during a local load test.",
    CloudPulse: "CloudPulse demo comparing costs, resource health and possible savings on AWS and Azure."
  };

  for (const link of document.querySelectorAll("[data-preview]")) {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const name = link.dataset.preview;
      title.textContent = name + " dashboard";
      image.alt = descriptions[name];
      image.src = original.href = link.href;
      preview.showModal();
    });
  }

  preview.addEventListener("click", event => {
    if (event.target !== preview) return;
    const bounds = preview.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) preview.close();
  });
}
