export default function decorate(block) {
  const link = block.querySelector("a");

  if (!link) return;

  const url = link.href;

  if (url.includes("youtube.com")) {
    const iframe = document.createElement("iframe");
    iframe.src = url.replace("watch?v=", "embed/");
    iframe.width = "560";
    iframe.height = "315";
    iframe.allowFullscreen = true;

    block.replaceChildren(iframe);
  }

  if (url.includes("twitter.com") || url.includes("x.com")) {
    const iframe = document.createElement("iframe");
    iframe.src = url;
    iframe.width = "100%";
    iframe.height = "500";

    block.replaceChildren(iframe);
  }
}
