/**
 * 与 assets 内 V6 中 activeDocVersion 推导逻辑保持一致，用于回归：
 * —— 全版本 × hash / search / 冲突 search 三种 URL 形态
 */
const VERSIONS = [
  "4.5.2",
  "4.5.1",
  "4.3.2",
  "4.3.1",
  "4.3.0",
  "4.2.0",
  "4.1.0",
  "4.0.1",
  "3.6.0",
  "3.5.1",
];

function activeDocVersionFromLocation(hash, search) {
  const locHash = hash || "";
  const locSearch = search || "";
  const locNo = locHash.replace(/^#/, "").replace(/^!/, "");
  const locQi = locNo.indexOf("?");
  const locPath = locQi >= 0 ? locNo.slice(0, locQi) : locNo;
  const hashQuery = locQi >= 0 ? locNo.slice(locQi + 1) : "";
  const locDm = locPath.match(/^\/?docs(?:\/(.*))?$/i);
  const yPathRaw = locDm
    ? locDm[1] ?? "guide"
    : (locPath.replace(/^\/+|\/+$/g, "") || "guide");
  const yPath = (yPathRaw || "guide").replace(/^\/+|\/+$/g, "") || "guide";
  void yPath;
  const hashParams = new URLSearchParams(hashQuery);
  const searchParams = new URLSearchParams(locSearch);
  const vInHash = /(?:^|[?&])v=/.test(locNo);
  const yHash = (hashParams.get("v") || "").trim();
  const ySearch = (searchParams.get("v") || "").trim();
  const hmH =
    vInHash && !yHash
      ? hashQuery.match(/^v=([^&]*)/) || hashQuery.match(/[&]v=([^&]*)/)
      : null;
  const yHash2 =
    yHash ||
    (hmH
      ? (() => {
          try {
            return decodeURIComponent(hmH[1]);
          } catch {
            return hmH[1];
          }
        })()
      : "");
  const yVersion = (vInHash ? yHash2 : ySearch || yHash2).trim();
  return yVersion || "4.5.2";
}

let failed = 0;
for (const v of VERSIONS) {
  const h1 = `#/docs/guide?v=${v}`;
  const got1 = activeDocVersionFromLocation(h1, "");
  if (got1 !== v) {
    console.error(`FAIL hash-only ${v}: got ${got1}`);
    failed++;
  }
  const got2 = activeDocVersionFromLocation("", `?v=${v}`);
  if (got2 !== v) {
    console.error(`FAIL search-only ${v}: got ${got2}`);
    failed++;
  }
  const stale = "?v=4.1.0";
  const got3 = activeDocVersionFromLocation(h1, stale);
  if (got3 !== v) {
    console.error(`FAIL hash wins over stale search ${v}: got ${got3}`);
    failed++;
  }
}

if (failed) {
  console.error(`\n${failed} case(s) failed`);
  process.exit(1);
}
console.log(`OK: ${VERSIONS.length * 3} cases (all versions × hash / search / conflict)`);
