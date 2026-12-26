/**
 * SEO guide pages targeting low-competition Google queries.
 *
 * These pages are English-only keyword landing pages. Their public paths are
 * registered in `ENGLISH_ONLY_PATHS` (see app/lib/seo.ts + server/api.ts) so
 * non-English URLs are not indexed, canonicalized or listed in non-en sitemaps.
 */

export type GuideStep = { title: string; desc: string };
export type GuideSection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: GuideStep[];
  table?: { headers: string[]; rows: string[][] };
  note?: string;
};
export type GuideFaq = { q: string; a: string };
export type GuideLink = { label: string; href: string; desc?: string };
export type GuidePage = {
  /** Base path without language prefix, e.g. "/share-html-file-on-linkedin". */
  path: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  badge: string;
  h1: string;
  subtitle: string;
  updated: string;
  quickAnswer: { title: string; text: string };
  stepsTitle?: string;
  steps?: GuideStep[];
  sections: GuideSection[];
  faqs: GuideFaq[];
  cta: {
    title: string;
    desc: string;
    primaryLabel: string;
    primaryHref: string;
    secondaryLabel?: string;
    secondaryHref?: string;
    note?: string;
  };
  related: GuideLink[];
};

const HOST_LINK = "/host-single-html";

export const GUIDE_PAGES: GuidePage[] = [
  // ---------------------------------------------------------------------------
  // 1. LinkedIn
  // ---------------------------------------------------------------------------
  {
    path: "/share-html-file-on-linkedin",
    metaTitle: "How to Share an HTML File on LinkedIn (So It Opens) | 100mini",
    metaDescription:
      "LinkedIn turns an .html attachment into a download. Paste your HTML on 100mini, get a link in about 30 seconds, and share a page people can open on any phone.",
    keywords:
      "how to share html file on linkedin, share html file on linkedin, post html on linkedin, upload html file to linkedin, html link on linkedin, share webpage on linkedin",
    badge: "HTML sharing guide",
    h1: "How to Share an HTML File on LinkedIn (So People Can Open It)",
    subtitle:
      "LinkedIn treats a .html attachment as a document download. Put the page online first, then share a link that opens in one tap on desktop and mobile.",
    updated: "December 26, 2026",
    quickAnswer: {
      title: "Quick answer",
      text: "LinkedIn does not render HTML uploads as web pages. Paste or upload the HTML to 100mini, click Publish, and copy the live link. Share that link in your post, comment, profile, or message and viewers open the page in their browser.",
    },
    stepsTitle: "Share an HTML page on LinkedIn in 3 steps",
    steps: [
      {
        title: "Put the HTML online",
        desc: "Open 100mini and paste your HTML or upload a .html or .zip file. Click Publish. No account is needed for an anonymous link.",
      },
      {
        title: "Copy the live link",
        desc: "You get a full-screen URL in about 30 seconds. Open it on your phone once to check the layout before you post.",
      },
      {
        title: "Post the link on LinkedIn",
        desc: "Paste the URL into a post, a comment, a message, or the Featured/Projects area of your profile. Add one line that tells people what they will see.",
      },
    ],
    sections: [
      {
        title: "Why an HTML upload does not work on LinkedIn",
        paragraphs: [
          "LinkedIn posts support text, images, video, documents, and links. An uploaded .html file is stored as a document, so viewers see a file card or a download prompt.",
          "On phones, tapping that file often opens a text viewer full of code or asks which app to use. If the page loads CSS, scripts, or images from other files, those files are not included in the upload and the page breaks.",
          "A hosted link avoids all of that. The URL points to a real page, so LinkedIn shows a link card and the viewer opens it in their browser.",
        ],
      },
      {
        title: "Ways to share an HTML page on LinkedIn",
        table: {
          headers: ["Method", "What viewers get", "Best for"],
          rows: [
            [
              "Hosted link (recommended)",
              "A live page that opens in their browser",
              "Portfolios, demos, quizzes, dashboards, landing pages",
            ],
            [
              "Upload the .html as a document",
              "A download that usually does not render",
              "Sharing source code with developers",
            ],
            [
              "Screenshot or PDF",
              "A static image with no interaction",
              "One quick preview or a backup slide",
            ],
          ],
        },
      },
      {
        title: "Make the LinkedIn link preview look right",
        paragraphs: [
          "LinkedIn builds its preview card from the page head. If your HTML has a clear title and description, the card explains what people are about to open.",
        ],
        bullets: [
          "Set a descriptive <title> and a short meta description in the HTML head.",
          "Add Open Graph tags (og:title, og:description, og:image) for a larger image card.",
          "Use a 1200x630 image for og:image so it looks sharp in the feed.",
          "Test the URL in the LinkedIn app before publishing the post. LinkedIn can cache an old preview if you change the page later.",
        ],
      },
      {
        title: "If the page is private or temporary",
        paragraphs: [
          "Anonymous links on 100mini stay online for 7 days, stay out of the public gallery, and are marked noindex.",
          "A free account keeps 5 pages permanently and unlocks an expiry from 1 hour to 30 days, a view limit, or a one-time burn-after-reading link.",
          "A link is not a password. Anyone who receives it can open it, so leave out private data if you plan to post it publicly.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I upload an HTML file directly to LinkedIn?",
        a: "LinkedIn accepts many document types, but it does not render an .html upload as a web page. The file arrives as a download or an unreadable preview. Host the HTML and share the link instead.",
      },
      {
        q: "How do I share an HTML page from Claude or ChatGPT on LinkedIn?",
        a: "Copy the HTML from the AI tool, paste it into 100mini, and click Publish. Then paste the live link into your LinkedIn post. The same workflow works for any single-file HTML output.",
      },
      {
        q: "Will the link open inside the LinkedIn mobile app?",
        a: "Yes. Tapping a link in the LinkedIn app opens it in the in-app browser. Check the page on your own phone first so the layout holds at a narrow width.",
      },
      {
        q: "Why does my LinkedIn link show no preview image?",
        a: "The HTML head likely lacks Open Graph tags, or LinkedIn cached an earlier version. Add og:title, og:description, and og:image, then share the link again.",
      },
      {
        q: "Do people need an account to view my page?",
        a: "No. Viewers open the link in any browser without signing in. Anonymous uploads last 7 days; log in if you want the page to stay up longer or expire on a schedule.",
      },
    ],
    cta: {
      title: "Publish your HTML page and get a link",
      desc: "Paste HTML or upload a .html/.zip file. Get a shareable link in about 30 seconds, free and without an account.",
      primaryLabel: "Publish HTML and get a link",
      primaryHref: HOST_LINK,
      secondaryLabel: "How single-file hosting works",
      secondaryHref: "/host-single-html",
      note: "Anonymous links last 7 days. Log in for permanent pages, expiry, view limits, or one-time burn links.",
    },
    related: [
      {
        label: "Share an HTML file with your teacher",
        href: "/share-html-file-with-teacher",
        desc: "A link your teacher can open on a phone or school laptop.",
      },
      {
        label: "Share an HTML file in Google Drive",
        href: "/share-html-file-in-google-drive",
        desc: "Why Drive downloads HTML and how to share a page instead.",
      },
      {
        label: "Host a single HTML file",
        href: "/host-single-html",
        desc: "The full guide to paste, publish, and share one HTML file.",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 2. Teacher
  // ---------------------------------------------------------------------------
  {
    path: "/share-html-file-with-teacher",
    metaTitle: "How to Share an HTML File With Your Teacher | 100mini",
    metaDescription:
      "Send your teacher a clickable link instead of an .html attachment. Paste or upload the file on 100mini and share it in Google Classroom, email, or chat.",
    keywords:
      "how to share html file with teacher, share html file with teacher on phone, send html file to teacher, submit html assignment, share html project with teacher, html file teacher iphone android",
    badge: "For students and teachers",
    h1: "How to Share an HTML File With Your Teacher (Phone or Computer)",
    subtitle:
      "An .html attachment often lands as a download or a wall of code. Turn it into a link your teacher can open in one tap, on a phone, tablet, or school laptop.",
    updated: "December 26, 2026",
    quickAnswer: {
      title: "Quick answer",
      text: "Upload the .html file to 100mini, click Publish, and send the live link in Google Classroom, Canvas, email, Teams, or chat. Your teacher opens the link in a browser. They do not need an account or a code editor.",
    },
    stepsTitle: "Send an HTML assignment to your teacher in 3 steps",
    steps: [
      {
        title: "Open your HTML file on 100mini",
        desc: "Use a browser to paste the HTML code or upload the .html file. If your project has separate CSS, image, or JS files, zip the folder first and upload the .zip.",
      },
      {
        title: "Click Publish and copy the link",
        desc: "100mini returns a full-screen URL in about 30 seconds. Open it on your phone and click through the page once to make sure every part works.",
      },
      {
        title: "Submit the link",
        desc: "Paste the link into the assignment comment in Google Classroom or Canvas, or send it by email or chat. Add your name and what the page is.",
      },
    ],
    sections: [
      {
        title: "Why your teacher cannot open the .html attachment",
        paragraphs: [
          "Teachers often grade on a school laptop or a phone. An .html file sent by email, Google Classroom, or a messaging app usually downloads instead of opening, and some school systems block .html attachments.",
          "On a phone, the preview may show source code or a blank screen. If your page uses separate style.css or image files, those files stay behind and the page looks broken even when it does open.",
          "A link solves the file-opening problem. The browser renders the page, scripts run, and images load from the same place for everyone.",
        ],
      },
      {
        title: "If your page has CSS, images, or JavaScript",
        bullets: [
          "Single file: keep the CSS in a <style> tag and the JavaScript in a <script> tag inside the .html file.",
          "Images: use full https:// URLs or embed small images as data URLs. Local paths like photo.jpg will not travel with the upload.",
          "Multi-file project: zip the folder with index.html at the top level, then upload the .zip. Relative links inside the folder keep working.",
          "Test the published link on your phone before you submit it.",
        ],
      },
      {
        title: "Where to send the link",
        table: {
          headers: ["Place", "What to do"],
          rows: [
            ["Google Classroom", "Add the link to the assignment comment or attach it as a link resource."],
            ["Canvas or another LMS", "Paste the link in the submission text box or the website URL field."],
            ["Email", "Paste the link in the message body and write one line explaining the page."],
            ["WhatsApp or chat", "Send the link instead of the file so it opens in the phone browser."],
          ],
        },
      },
      {
        title: "For teachers hosting a lesson or quiz",
        paragraphs: [
          "Teachers can publish an interactive page, a reading activity, or a quiz as a link and post it in Google Classroom.",
          "Anonymous links last 7 days. A free account keeps 5 pages permanently and adds an expiry from 1 hour to 30 days, a view limit, or a one-time burn-after-reading link for quiz answers.",
          "Pages are sandboxed and form submissions are blocked, so a page cannot collect passwords or submit a form to another site.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I send an HTML file to my teacher from my phone?",
        a: "Open 100mini in your phone browser, upload the .html file or paste the code, tap Publish, then copy the link into Classroom, email, or chat. Your teacher opens the link in their own browser.",
      },
      {
        q: "Does my teacher need an account to view my HTML page?",
        a: "No. Anyone with the link can open the page in a browser. Only you may need an account if you want a permanent page or an expiry setting.",
      },
      {
        q: "How long does the link stay online?",
        a: "Anonymous uploads are deleted after 7 days. A free account keeps 5 pages permanently and lets you set a custom expiry or view limit.",
      },
      {
        q: "Can I upload a .zip folder for a class project?",
        a: "Yes. Put index.html at the root of the zip along with your CSS, JavaScript, and image files, then upload the .zip. Anonymous uploads are limited to 5 MB; a logged-in account supports larger files.",
      },
      {
        q: "Can my teacher see my code?",
        a: "The link shows the rendered page. Anyone can still view HTML source in a browser, so do not put private notes or answers inside the file unless the page is meant to be shared.",
      },
    ],
    cta: {
      title: "Turn your HTML homework into a link",
      desc: "Paste your HTML or upload a .html/.zip file and get a link your teacher can open on any device.",
      primaryLabel: "Publish my HTML page",
      primaryHref: HOST_LINK,
      secondaryLabel: "Make an HTML file into a website",
      secondaryHref: "/make-html-file-into-website",
      note: "No account needed for a 7-day link. A free account keeps 5 pages permanently.",
    },
    related: [
      {
        label: "How to share an HTML file in Google Drive",
        href: "/share-html-file-in-google-drive",
        desc: "Why Drive shows code and how to share a page that opens.",
      },
      {
        label: "How to share an HTML file on LinkedIn",
        href: "/share-html-file-on-linkedin",
        desc: "Post a live page instead of a .html attachment.",
      },
      {
        label: "Host a single HTML file",
        href: "/host-single-html",
        desc: "Paste one file, publish it, and share the link.",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 3. Google Drive
  // ---------------------------------------------------------------------------
  {
    path: "/share-html-file-in-google-drive",
    metaTitle: "How to Share an HTML File in Google Drive (So It Opens) | 100mini",
    metaDescription:
      "Google Drive downloads HTML files instead of rendering them. Publish the file on 100mini and share a link that opens as a real web page.",
    keywords:
      "how to share html file in google drive, share html file in google drive, host html on google drive, html file google drive link, view html in google drive, google drive html preview",
    badge: "Google Drive guide",
    h1: "How to Share an HTML File in Google Drive (So It Opens as a Page)",
    subtitle:
      "Google Drive is good at storing files. It is not built to serve an .html file as a web page. Here is why the share link fails and the fastest way to fix it.",
    updated: "December 26, 2026",
    quickAnswer: {
      title: "Quick answer",
      text: "A Google Drive share link points to a file, not a live page, so viewers get a download prompt or a source preview. Upload the same HTML to 100mini and share that link instead. Keep the Drive copy for storage if you like.",
    },
    stepsTitle: "Turn a Google Drive HTML file into a shareable page",
    steps: [
      {
        title: "Download or copy the HTML from Drive",
        desc: "In Drive, right-click the .html file and choose Download, or open it and copy the code. If the page has a folder of assets, zip the folder first.",
      },
      {
        title: "Publish it on 100mini",
        desc: "Paste the HTML or upload the .html/.zip to 100mini and click Publish. No account is needed for an anonymous link.",
      },
      {
        title: "Share the new link",
        desc: "Copy the live URL from 100mini and share it by email, chat, Google Classroom, or a Google Doc. The link opens the rendered page in any browser.",
      },
    ],
    sections: [
      {
        title: "What happens when you share HTML from Google Drive",
        paragraphs: [
          "Google Drive stores the file and serves it to the viewer. When the file type is .html, the viewer usually gets a download or a file preview, not a rendered web page.",
          "Even if a preview loads, scripts are disabled, external CSS and images may be missing, and the link does not behave like a public URL. Google Drive's own web publishing features changed years ago and are not a simple one-click HTML host.",
        ],
      },
      {
        title: "Google Drive link vs hosted link",
        table: {
          headers: ["", "Google Drive share link", "100mini hosted link"],
          rows: [
            ["What opens", "Download prompt or file preview", "The rendered HTML page"],
            ["Runs JavaScript", "No", "Yes"],
            ["Works for recipients without a Google account", "Sometimes asks for access", "Yes, any browser"],
            ["Expiry options", "Manual delete", "7-day anonymous default, or 1 hour to 30 days with a free account"],
            ["Cost", "Free with a Google account", "Free, no account required for 7-day links"],
          ],
        },
      },
      {
        title: "When Google Drive still makes sense",
        bullets: [
          "Keep the source .html file in Drive as your editable backup.",
          "Share a PDF or image export from Drive when the page does not need to be interactive.",
          "Use a Google Doc to hold a list of published links for a class or team.",
        ],
      },
      {
        title: "Privacy and sharing controls",
        paragraphs: [
          "Anonymous 100mini links are unlisted, excluded from the public gallery, and marked noindex. They stay live for 7 days.",
          "A free account keeps 5 pages permanently and lets you set an expiry, a view limit, or a one-time burn-after-reading link.",
          "Anyone with the link can open the page. Treat the URL like a shared document link and leave out passwords or private records.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I host an HTML website on Google Drive for free?",
        a: "Google Drive is file storage, not web hosting. It does not serve an .html file as a rendered public website. Use a host such as 100mini for the live page and keep Drive for storage.",
      },
      {
        q: "Why does my HTML file download instead of opening?",
        a: "Drive sends the file as an attachment or shows a file preview rather than rendering it in a browser tab. Publishing the HTML on a host gives you a URL whose content type is a web page.",
      },
      {
        q: "Can I keep the file in Google Drive and still share a live link?",
        a: "Yes. Keep the source file in Drive and publish a copy on 100mini. When you edit the file, publish it again to update the page.",
      },
      {
        q: "Will the Google Drive HTML link work on a phone?",
        a: "It usually opens the Drive app or a download screen, and an HTML file may show as code. A hosted page link opens in the mobile browser and renders normally.",
      },
      {
        q: "Does 100mini work with Google Classroom and Google Docs?",
        a: "Yes. Paste the hosted link into a Google Doc, a Google Classroom assignment, or a Gmail message. Viewers click it and the page opens in their browser.",
      },
    ],
    cta: {
      title: "Get a link that opens as a real page",
      desc: "Paste your HTML from Google Drive or upload the file to 100mini. Share a live URL in about 30 seconds.",
      primaryLabel: "Publish HTML and get a link",
      primaryHref: HOST_LINK,
      secondaryLabel: "Host a single HTML file",
      secondaryHref: "/host-single-html",
      note: "Anonymous links last 7 days. A free account keeps 5 pages permanently and adds expiry or view limits.",
    },
    related: [
      {
        label: "Share an HTML file with your teacher",
        href: "/share-html-file-with-teacher",
        desc: "Submit a clickable link in Google Classroom or email.",
      },
      {
        label: "Share an HTML file on LinkedIn",
        href: "/share-html-file-on-linkedin",
        desc: "Post a live page instead of a downloadable file.",
      },
      {
        label: "Make an HTML file into a website",
        href: "/make-html-file-into-website",
        desc: "Compare a quick link with a real domain deployment.",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 4. One-time view HTML link
  // ---------------------------------------------------------------------------
  {
    path: "/one-time-view-html-link",
    metaTitle: "One-Time View HTML Link Generator: Opens Once | 100mini",
    metaDescription:
      "Create a one-time view HTML link for free. Paste HTML, set the view limit to 1, and share a link that burns after the first real view.",
    keywords:
      "one time view html link, one time view html link generator, view once html link, html link that opens once, one time html page link, self destructing html link",
    badge: "One-time links",
    h1: "One-Time View HTML Link Generator",
    subtitle:
      "Paste an HTML page and get a link that opens once. After the first real view, the content is deleted and the URL shows a short burned notice.",
    updated: "December 26, 2026",
    quickAnswer: {
      title: "Quick answer",
      text: "On 100mini, paste your HTML or upload a .html/.zip file, log in with a free account, choose One-time link (max views: 1), and publish. After the first real open, the page content is removed from the server. Link previews and crawlers do not count as a view.",
    },
    stepsTitle: "Create a one-time view HTML link in 3 steps",
    steps: [
      {
        title: "Paste your HTML",
        desc: "Drop your HTML/CSS/JS into the editor or upload a .html or .zip file. Single-file pages up to 5 MB work anonymously.",
      },
      {
        title: "Pick the one-time view limit",
        desc: "Log in with a free account, then choose the one-time option (max views: 1). You can also pick 3, 5, or 10 views, or an expiry from 1 hour to 30 days.",
      },
      {
        title: "Share the secret link",
        desc: "Copy the URL or QR code. The first real open consumes the link and deletes the page content.",
      },
    ],
    sections: [
      {
        title: "What one-time view means",
        paragraphs: [
          "A one-time view link is a normal HTML page with two extra controls: a view counter and a burn rule. When the counter reaches the limit, 100mini removes the stored page.",
          "The URL keeps working as a small notice, so the reader sees that the link was already opened instead of a generic error page.",
          "One-time pages are excluded from the public gallery, search engines, and sitemaps.",
        ],
      },
      {
        title: "What counts as a view",
        bullets: [
          "A real browser open of the page counts as one view.",
          "Crawlers and link-preview fetchers do not count, so Slack, WhatsApp, and messaging previews do not burn the link.",
          "QR scanners that only fetch preview metadata do not burn it either.",
          "The page is deleted after the allowed views are reached or the expiry time passes, whichever comes first.",
        ],
      },
      {
        title: "One-time view vs expiry vs anonymous link",
        table: {
          headers: ["Option", "What happens", "Account needed?"],
          rows: [
            ["One-time view", "Page content is deleted after 1 real open", "Free login"],
            ["Expiry timer", "Page disappears after 1 hour to 30 days", "Free login"],
            ["View limit (3/5/10)", "Page disappears after a set number of opens", "Free login"],
            ["Anonymous upload", "Page disappears automatically after 7 days", "No"],
          ],
        },
      },
      {
        title: "Good uses for a view-once HTML link",
        bullets: [
          "Send quiz answers to one student without leaving the answers online.",
          "Share a private preview or draft with a client one time.",
          "Drop a sensitive snippet into a group chat so it cannot be re-read later.",
          "Hand over a temporary password reset page or one-off instructions as an HTML page.",
        ],
      },
      {
        title: "Before you send it",
        paragraphs: [
          "Do not open the final link yourself on a device you plan to count. If you want to test the page layout, publish a separate copy or test before you enable the one-time setting.",
          "The page is static HTML. Keep form fields out of it because form submissions are blocked on 100mini, and do not embed real passwords in the markup.",
        ],
        note: "One-time links are free for logged-in users and do not use your 5 permanent page slots.",
      },
    ],
    faqs: [
      {
        q: "Is a one-time view HTML link free?",
        a: "Yes. Log in with a free account, choose the one-time option when you publish, and the link is free. It does not use your permanent page quota or points.",
      },
      {
        q: "Do link previews burn my one-time link?",
        a: "No. Crawlers, link-preview fetchers, and QR metadata scans are not counted as views. The link burns on the first real page open.",
      },
      {
        q: "Can I allow more than one view?",
        a: "Yes. Pick a view limit of 1, 3, 5, or 10, or leave it unlimited and use an expiry timer instead.",
      },
      {
        q: "Can I create a one-time link without an account?",
        a: "Anonymous uploads get a link that auto-destroys after 7 days. View limits and burn-after-reading need a free login so the page can be tied to an owner.",
      },
      {
        q: "What happens when the link is opened a second time?",
        a: "The stored HTML has already been deleted. The URL shows a short notice that the page was opened or expired.",
      },
    ],
    cta: {
      title: "Create a one-time view HTML link",
      desc: "Paste your HTML, set the view limit to 1, and get a link that burns after the first open.",
      primaryLabel: "Create a one-time link",
      primaryHref: "/burn-after-reading-link",
      secondaryLabel: "Set an expiry instead",
      secondaryHref: "/temporary-link",
      note: "View limit and burn settings require a free login. Anonymous uploads default to 7 days.",
    },
    related: [
      {
        label: "HTML page that deletes itself after 24 hours",
        href: "/html-page-that-deletes-itself-after-24-hours",
        desc: "Use a 1-day expiry when the page just needs to disappear.",
      },
      {
        label: "Burn-after-reading link generator",
        href: "/burn-after-reading-link",
        desc: "The full tool page for one-time and expiring links.",
      },
      {
        label: "Temporary HTML link",
        href: "/temporary-link",
        desc: "Pick an expiry from 1 hour to 30 days.",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 5. HTML page that deletes itself after 24 hours
  // ---------------------------------------------------------------------------
  {
    path: "/html-page-that-deletes-itself-after-24-hours",
    metaTitle: "HTML Page That Deletes Itself After 24 Hours | 100mini",
    metaDescription:
      "Set an HTML page to disappear after one day. Paste your HTML, choose a 1-day expiry on 100mini, and share a link that stops working automatically.",
    keywords:
      "html page that deletes itself after 24 hours, self destructing html page, self destructing html page generator, expiring html page, html page expires after 24 hours, temporary html page",
    badge: "Auto-expiring pages",
    h1: "How to Make an HTML Page That Deletes Itself After 24 Hours",
    subtitle:
      "Set a one-day expiry on a hosted HTML page. The page is removed on the server after 24 hours, so you do not need a cron job or a JavaScript countdown.",
    updated: "December 26, 2026",
    quickAnswer: {
      title: "Quick answer",
      text: "On 100mini, paste your HTML, log in with a free account, set the expiry to 1 day, and publish. The server removes the page after 24 hours. Anonymous uploads stay up for 7 days by default.",
    },
    stepsTitle: "Set a 24-hour expiry in 3 steps",
    steps: [
      {
        title: "Paste or upload the HTML",
        desc: "Paste your HTML/CSS/JS or upload a .html or .zip file. The page can be a single file or a zipped folder with index.html.",
      },
      {
        title: "Choose a 1-day expiry",
        desc: "Log in with a free account, open the expiry options, and select 1 day. You can also pick 1 hour, 7 days, 30 days, or a custom time from 1 minute to 30 days.",
      },
      {
        title: "Publish and share the link",
        desc: "Copy the link or QR code and send it before the timer runs out. After 24 hours the URL stops serving the page.",
      },
    ],
    sections: [
      {
        title: "Why a JavaScript timer is not enough",
        paragraphs: [
          "The usual tutorial answer is to add a script that redirects or hides the page after 24 hours. That code runs in the visitor's browser, so anyone can disable JavaScript, pause the timer, or save the HTML.",
          "The file still sits on the server. A screenshot, a cached copy, or a direct fetch can expose the content long after the script says it expired.",
          "Server-side expiry fixes that. The host records an expiry time when you publish and removes the page when the time passes.",
        ],
      },
      {
        title: "Self-destructing HTML page options",
        bullets: [
          "1-day expiry: the page is removed after 24 hours from publish time.",
          "Custom expiry: choose anything from 1 minute to 30 days.",
          "View limit: the page disappears after 1, 3, 5, or 10 opens.",
          "One-time burn: the page is deleted after the first real view.",
          "Anonymous uploads: always expire after 7 days, with no account needed.",
        ],
      },
      {
        title: "When to use a 24-hour page",
        bullets: [
          "Share a one-day homework link or quiz review with a class.",
          "Send a time-limited preview of a design or prototype to a client.",
          "Post a temporary form or event link in a group chat.",
          "Share a page that should not stay searchable or reachable next week.",
        ],
      },
      {
        title: "What happens after the timer ends",
        paragraphs: [
          "At the expiry time the stored page is removed and the link stops serving the HTML. Keep this in mind for people who open the link late.",
          "Expiring pages are excluded from the public gallery and marked noindex. The expiry timer is enforced by the server, not by code in the page.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I set an HTML page to expire in 24 hours for free?",
        a: "Yes. A free account unlocks expiry from 1 hour to 30 days, including a 1-day option. Anonymous uploads without an account expire after 7 days.",
      },
      {
        q: "What happens to the link after 24 hours?",
        a: "The page content is removed from the server and the URL stops showing it. Visitors who arrive later see an expired notice instead of your page.",
      },
      {
        q: "Can I make the page delete after the first view instead?",
        a: "Yes. When you publish, choose the one-time view limit. The page burns after the first real browser open rather than waiting for a timer.",
      },
      {
        q: "Does the page need a server or a cron job?",
        a: "No. 100mini stores the expiry with the page and removes it on its side. You only paste the HTML and pick the time.",
      },
      {
        q: "Can I still use a countdown inside the page?",
        a: "You can add a countdown in your own HTML, but it is only visual. The real removal happens on the host at the expiry time, even if the page is closed.",
      },
    ],
    cta: {
      title: "Publish a page that expires in 24 hours",
      desc: "Paste your HTML, choose a 1-day expiry, and share the link. The page is removed automatically.",
      primaryLabel: "Create a temporary HTML link",
      primaryHref: "/temporary-link",
      secondaryLabel: "Make it burn after one view",
      secondaryHref: "/burn-after-reading-link",
      note: "Expiry settings require a free login. Anonymous uploads last 7 days.",
    },
    related: [
      {
        label: "One-time view HTML link generator",
        href: "/one-time-view-html-link",
        desc: "Make a link that opens once and then burns.",
      },
      {
        label: "Temporary HTML link",
        href: "/temporary-link",
        desc: "Choose any expiry from 1 hour to 30 days.",
      },
      {
        label: "Host a single HTML file",
        href: "/host-single-html",
        desc: "Paste or upload one file and get a shareable link.",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 6. Lost dog poster in Spanish
  // ---------------------------------------------------------------------------
  {
    path: "/lost-dog-poster-in-spanish",
    metaTitle: "Lost Dog Poster in Spanish (Free Printable) | 100mini",
    metaDescription:
      "Copy-ready Spanish text for a lost dog poster, plus a free generator for a printable flyer with photo, contact details, and a QR code.",
    keywords:
      "lost dog poster in spanish, lost dog flyer in spanish, missing dog poster in spanish, se busca perro perdido, cartel de perro perdido, lost pet poster spanish template, printable lost dog poster spanish",
    badge: "Free template + QR",
    h1: "Lost Dog Poster in Spanish (Free Printable Template + QR Code)",
    subtitle:
      "Copy-ready Spanish words for a lost dog flyer, plus a free tool that turns your photo and details into a print-ready poster with a scannable QR code.",
    updated: "December 26, 2026",
    quickAnswer: {
      title: "Quick answer",
      text: "Put SE BUSCA PERRO at the top in large bold letters, add a clear photo, your dog's name and description, the last place and time seen, your phone number, and a reward if you offer one. For a ready-made flyer, fill in the free PET Safe poster generator and export it as A4.",
    },
    stepsTitle: "Make a Spanish lost dog poster in 3 steps",
    steps: [
      {
        title: "Open the free poster generator",
        desc: "Go to the PET Safe poster maker. Fill in your dog's name, breed, color, photo, last seen place and time, and your contact number.",
      },
      {
        title: "Add a QR code",
        desc: "Generate the QR tag so a finder can scan the poster with a phone camera. The QR page can show contact buttons and let the finder send a location without installing an app.",
      },
      {
        title: "Export and print",
        desc: "Choose a size: A4/A5 for printing, 1:1 square for social feeds, or 9:16 for stories. Print at home or a copy shop and post it near the place your dog went missing.",
      },
    ],
    sections: [
      {
        title: "Spanish text for a lost dog poster",
        table: {
          headers: ["English", "Spanish"],
          rows: [
            ["LOST DOG", "SE BUSCA PERRO / PERRO PERDIDO"],
            ["LOST CAT", "SE BUSCA GATO / GATO PERDIDO"],
            ["Reward", "RECOMPENSA"],
            ["Last seen", "VISTO POR ÚLTIMA VEZ"],
            ["Date / time", "Fecha / Hora"],
            ["If you see him, call", "Si lo ves, llama al"],
            ["If you see her, call", "Si la ves, llama al"],
            ["Please do not chase", "Por favor, no lo persigas"],
            ["He is shy", "Es tímido"],
            ["Needs daily medication", "Necesita medicación diaria"],
            ["Scan for full profile", "Escanea para ver el perfil completo"],
            ["Thank you", "Gracias"],
          ],
        },
      },
      {
        title: "Copy-paste Spanish lost dog template",
        paragraphs: [
          "SE BUSCA PERRO",
          "Nombre: [NOMBRE]",
          "Raza y color: [RAZA / COLOR]",
          "Última vez visto: [LUGAR] el [FECHA] a las [HORA].",
          "Descripción: [TAMAÑO, COLLAR, SEÑAS PARTICULARES].",
          "Recompensa: $[MONTO].",
          "Si lo ves, llama al [TELÉFONO]. Por favor, no lo persigas; es muy tímido.",
          "Escanea el código QR para enviar tu ubicación.",
        ],
        note: "Replace the bracketed text with your dog's details. For a female dog, change tímido to tímida and lo to la.",
      },
      {
        title: "Tips that make a lost dog flyer work",
        bullets: [
          "Make SE BUSCA PERRO the largest text on the page. People read it from a moving car.",
          "Use one large, clear photo. A full-body photo plus a face close-up works best if you have room.",
          "Write the last seen location and date in plain words neighbors recognize.",
          "Print in black and white if color is not available. A strong headline and photo still read well.",
          "Put the poster in a plastic sleeve outdoors so rain does not destroy it.",
          "Share the 1:1 square version in local Facebook groups, Nextdoor, and neighborhood chats.",
        ],
      },
      {
        title: "Why a QR code helps on a Spanish poster",
        paragraphs: [
          "A traditional flyer shows a phone number anyone can read. Some finders hesitate to call a stranger, or they spot the dog at night and cannot describe the place.",
          "A QR code lets a finder scan the poster with a normal phone camera, see your dog's profile, tap a call button, or send their location. You can also use a privacy-relayed contact button instead of printing a second phone number.",
          "The PET Safe tool is free, runs in your browser, and keeps your pet profile on your device. It also has a Spanish interface at /es/petsafe.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do you say lost dog in Spanish?",
        a: "The clearest options are PERRO PERDIDO and SE BUSCA PERRO. SE BUSCA PERRO is the phrase people expect to see in large letters at the top of a lost dog poster.",
      },
      {
        q: "How do you say lost cat in Spanish?",
        a: "Use GATO PERDIDO or SE BUSCA GATO. For a female cat, SE BUSCA GATA is also natural.",
      },
      {
        q: "Can I make the poster bilingual?",
        a: "Yes. Put SE BUSCA PERRO on one line and LOST DOG below it. A bilingual poster reaches both Spanish-speaking and English-speaking neighbors.",
      },
      {
        q: "Do I need Canva or Word to make the poster?",
        a: "No. Use the free PET Safe poster generator to add your photo, details, and QR code, then export an A4/A5 or square image. You can also copy the Spanish template above into any editor.",
      },
      {
        q: "Can I open the poster generator in Spanish?",
        a: "Yes. The PET Safe tool is localized in Spanish, French, Portuguese, and Chinese. Open /es/petsafe for the Spanish interface.",
      },
    ],
    cta: {
      title: "Make a free lost dog poster with a QR code",
      desc: "Add your photo and details, export a print-ready A4 poster or square social image, and share it near your neighborhood.",
      primaryLabel: "Open the free poster maker",
      primaryHref: "/petsafe",
      secondaryLabel: "Open in Spanish (es/petsafe)",
      secondaryHref: "/es/petsafe",
      note: "Free, no signup. The poster and QR preview are generated in your browser; anonymous QR pages last 7 days.",
    },
    related: [
      {
        label: "Lost pet poster maker with QR code",
        href: "/petsafe",
        desc: "Create a printable poster, QR tag, and broadcast copy.",
      },
      {
        label: "Share an HTML file with your teacher",
        href: "/share-html-file-with-teacher",
        desc: "Send a class webpage as a link.",
      },
      {
        label: "Host a single HTML file",
        href: "/host-single-html",
        desc: "Publish a single HTML page and get a link.",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 7. ChatGPT Sites export code
  // ---------------------------------------------------------------------------
  {
    path: "/chatgpt-sites-export-code",
    metaTitle: "ChatGPT Sites Export Code: Host It as a Link | 100mini",
    metaDescription:
      "Export the code from ChatGPT Sites, upload the HTML or ZIP to 100mini, and get a standalone link you can share and control.",
    keywords:
      "chatgpt sites export code, chatgpt sites export, export chatgpt site, download chatgpt site code, host chatgpt site, chatgpt sites html, move chatgpt site hosting",
    badge: "ChatGPT Sites guide",
    h1: "How to Export ChatGPT Sites Code and Host It as a Link",
    subtitle:
      "Move a site built in ChatGPT Sites to your own hosting. Export the files, check index.html, and publish a standalone link you can share anywhere.",
    updated: "December 26, 2026",
    quickAnswer: {
      title: "Quick answer",
      text: "Use the export option in ChatGPT Sites to download the site files (availability depends on your plan and workspace). Check that index.html sits at the top of the folder, then upload the .html or .zip to 100mini and click Publish to get a standalone link.",
    },
    stepsTitle: "Export and host a ChatGPT Site in 3 steps",
    steps: [
      {
        title: "Export the site from ChatGPT",
        desc: "Open your ChatGPT Site and use the export or download code option. OpenAI's help center page Creating and using ChatGPT Sites lists what your plan supports. Save the files or ZIP to your computer.",
      },
      {
        title: "Check index.html and assets",
        desc: "Unzip the download and make sure index.html is at the root next to its CSS, JavaScript, and image files. Keep the folder structure intact when you re-zip it.",
      },
      {
        title: "Upload to 100mini and publish",
        desc: "Upload the .zip or paste the single-file HTML on 100mini, click Publish, and copy the live link. Anonymous links last 7 days; a free account keeps 5 pages permanently.",
      },
    ],
    sections: [
      {
        title: "What you get when you export a ChatGPT Site",
        paragraphs: [
          "An exported site is a static bundle: HTML pages, stylesheets, scripts, and media files. That is exactly what a simple static host needs.",
          "If the site is a single self-contained HTML file, you can paste the code directly into 100mini. If it is a folder with several files, zip the folder first and upload the .zip.",
        ],
      },
      {
        title: "Hosting options after export",
        table: {
          headers: ["Option", "Best for", "What to know"],
          rows: [
            ["Keep it in ChatGPT Sites", "Staying inside ChatGPT", "Hosting and URL stay under OpenAI's platform"],
            ["100mini", "One static HTML page or ZIP", "No signup for 7-day links, optional expiry and one-time burn"],
            ["Netlify or Vercel", "A developer project", "Needs an account, often a Git repo or CLI"],
            ["GitHub Pages", "A public repo", "Needs a GitHub account and repository"],
          ],
        },
      },
      {
        title: "What may not come across in an export",
        bullets: [
          "Server-side code, API routes, databases, and background jobs do not run on a static host.",
          "Environment variables and secret keys are not part of the exported files. Do not paste secrets into HTML.",
          "HTML forms cannot submit on 100mini because form submissions are blocked for safety. Replace a form with a link to an external form service or a mailto: button.",
          "Relative paths matter. If images or scripts return 404, check that the files sit in the folders the HTML expects.",
        ],
      },
      {
        title: "If export is not available in your workspace",
        paragraphs: [
          "ChatGPT Sites features roll out by plan and workspace. If you do not see an export option, open the site editor and copy the HTML and assets you need, or ask ChatGPT to output the page as a single self-contained HTML file with inline CSS and JavaScript.",
          "Once you have one HTML file, paste it into 100mini and publish. The link opens full-screen on any device.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I download the code from ChatGPT Sites?",
        a: "Open the site in ChatGPT Sites and use its export or download code option. The OpenAI help page Creating and using ChatGPT Sites documents the option for your plan. Save the files or ZIP locally before uploading them to another host.",
      },
      {
        q: "Can I host a ChatGPT Site outside ChatGPT for free?",
        a: "Yes, when you can export the static HTML files. Upload the .html or .zip to 100mini and click Publish. Anonymous links are free and last 7 days; a free account keeps 5 pages permanently.",
      },
      {
        q: "Why does my exported site look broken on another host?",
        a: "Common causes are a missing index.html at the root, broken relative asset paths, or features that need a server runtime such as API routes or a database. Check the browser console for 404 errors and keep the exported folder structure intact.",
      },
      {
        q: "Does 100mini host a full multi-file site?",
        a: "Yes for static files. Upload a .zip with index.html and its assets. 100mini does not run server-side code, databases, or background jobs.",
      },
      {
        q: "What happens to forms in an exported ChatGPT Site?",
        a: "Form submissions are blocked on 100mini as a security measure. Point the form to an external form service or replace it with a mailto: link or a button that opens another URL.",
      },
    ],
    cta: {
      title: "Host your exported ChatGPT Site",
      desc: "Upload the HTML or ZIP, publish in about 30 seconds, and share a standalone link you control.",
      primaryLabel: "Upload HTML or ZIP",
      primaryHref: HOST_LINK,
      secondaryLabel: "ChatGPT Sites vs Claude artifacts",
      secondaryHref: "/alternatives/ai-native-share",
      note: "Static HTML only. Anonymous links last 7 days; a free account keeps 5 pages permanently.",
    },
    related: [
      {
        label: "Publish a Claude artifact as a live link",
        href: "/claude-artifact-to-link",
        desc: "The same workflow for Claude HTML artifacts.",
      },
      {
        label: "ChatGPT Sites and Claude artifacts alternative",
        href: "/alternatives/ai-native-share",
        desc: "How portable HTML links compare with platform sharing.",
      },
      {
        label: "Host a single HTML file",
        href: "/host-single-html",
        desc: "Paste HTML or upload a .zip and get a shareable link.",
      },
    ],
  },
];

export const GUIDE_PAGES_BY_PATH: Record<string, GuidePage> = Object.fromEntries(
  GUIDE_PAGES.map((p) => [p.path, p])
);

/** All English-only guide paths (used to skip non-en hreflang, canonical, sitemap). */
export const ENGLISH_ONLY_PATHS: string[] = GUIDE_PAGES.map((p) => p.path);

export function getGuide(path: string): GuidePage {
  const guide = GUIDE_PAGES_BY_PATH[path];
  if (!guide) throw new Error(`Unknown guide path: ${path}`);
  return guide;
}
