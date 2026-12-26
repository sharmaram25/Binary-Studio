import { Reveal } from "@/components/reveal";
import { Download } from "@/components/ui/icons";
import { Roll } from "@/components/ui/roll";
import type { AppDownload } from "@/lib/projects";

const systems = {
  android: {
    label: "Download for Android",
    steps: [
      "Open this page on your Android phone and tap the download button.",
      "Open the downloaded file. The first time, Android asks you to allow installs from your browser.",
      "Tap Install.",
    ],
    note: "Android asks this for any app that comes from a website instead of the Play Store.",
  },
  windows: {
    label: "Download for Windows",
    steps: [
      "Download the installer. You need 64-bit Windows 11, or Windows 10 version 2004 or later.",
      "Open it. If Windows says it protected your PC, choose More info, then Run anyway.",
      "Follow the installer, then create your vault and write down the recovery code.",
    ],
    note: "Windows may show that message because the installer isn’t code-signed yet.",
  },
};

/** Starts the download straight away, with the file size beside it. */
export function DownloadButton({ download, small = false }: { download: AppDownload; small?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <a href={download.href} rel="noreferrer" className={`btn btn-primary ${small ? "btn-sm" : ""}`}>
        <Roll>{systems[download.system].label}</Roll> <Download />
      </a>
      <span className="text-sm text-muted">Free · {download.size}</span>
    </div>
  );
}

/** How to install the app. */
export function InstallGuide({ download }: { download: AppDownload }) {
  const { steps, note } = systems[download.system];
  return (
    <Reveal className="grid gap-3 md:grid-cols-12">
      <h2 className="title text-xl md:col-span-4 md:pt-1">Try it yourself</h2>
      <div className="md:col-span-8">
        <p className="text-lg">It’s free, and it works offline with no account.</p>
        <ol className="mt-5 max-w-2xl list-decimal space-y-2 pl-5 text-lg marker:text-muted">
          {steps.map((step) => (
            <li key={step} className="pl-1.5">
              {step}
            </li>
          ))}
        </ol>
        <p className="mt-4 max-w-2xl text-muted">{note}</p>
        <div className="mt-7">
          <DownloadButton download={download} />
        </div>
      </div>
    </Reveal>
  );
}
