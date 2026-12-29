const RES_CORE_DEB13 = [
  // update at 2026/12/29, start from: https://packages.debian.org/search?keywords=ca-certificates
  [ 'https://ftp.debian.org/debian/pool/main/c/ca-certificates/ca-certificates_20250419+deb13u1_all.deb', 'c10585ac22c7f617a73d394eea29ba71d0356f350ae973b19043d1b017f80f54' ], // <all> ca-certificates (20250419+deb13u1)
  [ 'https://security.debian.org/debian-security/pool/updates/main/o/openssl/openssl_3.5.10-1~deb13u1_amd64.deb', 'e525d011b6f9911b831260b9204e421c0fc1c3bf007b0070d4928ee7f7f4b890' ], // <amd64> openssl (3.5.10-1~deb13u1)
  [ 'https://security.debian.org/debian-security/pool/updates/main/o/openssl/openssl_3.5.10-1~deb13u1_arm64.deb', 'd7ea0b39752015615fe84e30db6dd724da8d0a27a506b75f3aa83814d84cf6d4' ], // <arm64> openssl (3.5.10-1~deb13u1)
  [ 'https://security.debian.org/debian-security/pool/updates/main/o/openssl/libssl3t64_3.5.10-1~deb13u1_amd64.deb', '0637cf06d62cb22ef7b285b2e9b43a2ad6c27efcd6cc477e4b17115ded573031' ], // <amd64> libssl3t64 (3.5.10-1~deb13u1)
  [ 'https://security.debian.org/debian-security/pool/updates/main/o/openssl/libssl3t64_3.5.10-1~deb13u1_arm64.deb', '4b4eaf64e5c5eccbbd561f30620f4e37e66b32de0cde5f90c7c44f5c2a42fc56' ], // <arm64> libssl3t64 (3.5.10-1~deb13u1)
  // update at 2026/03/04, check: https://packages.debian.org/search?keywords=libjemalloc2
  [ 'https://ftp.debian.org/debian/pool/main/j/jemalloc/libjemalloc2_5.3.0-3_amd64.deb', 'e7d64919e620e8ea46960104efe1e9c977d751e5b610a5d89b0b51aeae9530d7' ], // <amd64> libjemalloc2 (5.3.0-3)
  [ 'https://ftp.debian.org/debian/pool/main/j/jemalloc/libjemalloc2_5.3.0-3_arm64.deb', '437c48a6d591579bc812fc583ff0f28ac34a7d5c36b7d4e9f4f8809650430f3e' ], // <arm64> libjemalloc2 (5.3.0-3)
]

const RES_NODE = [
  // update at 2026/12/29, check: https://nodejs.org/download/release/latest-v24.x/SHASUMS256.txt
  [ 'https://nodejs.org/download/release/latest-v24.x/node-v24.24.0-linux-x64.tar.gz  '.trim(), 'dde10a3a9dc4b3a942ecd0aef322dd9ed3ad869eebe7988cfba8101efd6ea937', 'node-@@@-amd64.tar.gz' ], // NOTE: fix filename
  [ 'https://nodejs.org/download/release/latest-v24.x/node-v24.24.0-linux-arm64.tar.gz'.trim(), 'b6f6681e3560e4d61ffbcd6686e25640624276f4b6b28015647bbeee0fb9a5a8', 'node-@@@-arm64.tar.gz' ], // NOTE: fix filename
  // update at 2026/11/20, check: `{ npm view npm@next-11; npm view @dr-js/core@latest; npm view @dr-js/dev@latest; } | grep -e tarball -e integrity`
  [ 'https://registry.npmjs.org/npm/-/npm-11.21.3.tgz         '.trim(), '5Cf+jE+XctbhH/zjOOqXC+ity7eec/Tkk4Ql38tf6w+1htp2wYPHmE4c1R1Es3DY227Ac14+SLrlYJwkBicbTg==:sha512:base64' ],
  [ 'https://registry.npmjs.org/@dr-js/core/-/core-0.5.17.tgz '.trim(), 'xHPK1TEXbvTKyH1UafKZFWqSqZZaYEtTLZ6hVEvYasmm3sFSUPA0rbw/r1DPGRJ7QlLkdzCewS4t11C1B9l0DA==:sha512:base64', 'dr-js-@@@.tgz' ], // NOTE: fix filename
  [ 'https://registry.npmjs.org/@dr-js/dev/-/dev-0.5.14.tgz   '.trim(), 'KWwHsqxHrOtuVNPTq2chms7bXsQnti05UXp7dQIWUGVqOC+nQs6uN1KlIRqwJXZ5eo2pZnNCjk+GQ3RcpEyfjg==:sha512:base64', 'dr-dev-@@@.tgz' ], // NOTE: fix filename
]
const RES_NGINX = [
  // update at 2026/12/29, use Stable version, check: https://nginx.org/en/download.html
  // and: https://github.com/google/ngx_brotli
  [ 'https://nginx.org/download/nginx-1.30.9.tar.gz             '.trim(), 'ac9d2bdee6da1f98e12eedf25775048dab2ca2253a4979f54f0402eaaf414039' ], // TODO: need to calc hash yourself
  [ 'https://github.com/google/brotli/archive/db24a98aed38a1.zip'.trim(), '737570594f4778ef0b191019b67dea7419ab0fad30f3f9ec62b3eff9fb374921', 'brotli.zip' ], // specify filename // TODO: need to calc hash yourself
  [ 'https://github.com/google/ngx_brotli/archive/53e0fb55f2.zip'.trim(), 'aa72893ba3e428909c658d920704c9e56aa3d5d6fec12d71bba4121f2a489848', 'ngx-brotli.zip' ], // specify filename // TODO: need to calc hash yourself
]
const RES_GO = [
  // update at 2026/12/29, use 2nd-recent-minor version if latest version's patch version < 2, check: https://go.dev/dl/
  [ 'https://go.dev/dl/go1.27.5.linux-amd64.tar.gz', '174b28eaedab04ef98bf14ee72d24122d14f66fcde618c76028b61d9f88fff91' ],
  [ 'https://go.dev/dl/go1.27.5.linux-arm64.tar.gz', '6646f0fca41f88090aef3ebbfc2b93a80b33c329f16f8a140302809eea0ebbdb' ],
]
// update at 2026/12/29, check: ".github/check-layer-package-latest.js"
const RES_F_BIT_DEB13 = [
  [ 'https://packages.fluentbit.io/debian/trixie/pool/main/f/fluent-bit/fluent-bit_5.2.2_amd64.deb', '64d6009c8cc5d819cb6de996738f4a69a0c0e3dc6a9828549a5cba7c1f81855c' ], // <amd64> fluent-bit
  [ 'https://packages.fluentbit.io/debian/trixie/pool/main/f/fluent-bit/fluent-bit_5.2.2_arm64.deb', '3d1b112e5af553e843489bb39f938646af38de519fea8701428ad2be4647a1d6' ], // <arm64> fluent-bit
]
// update at 2026/11/20, from: https://www.ruby-lang.org/en/downloads/releases/
const RES_RUBY3 = [ [ 'https://cache.ruby-lang.org/pub/ruby/3.4/ruby-3.4.13.tar.gz', 'd0d3bf3dd8c224a3c3b7ecd816a0f1b2cbcf4f87b5afcbdbe91d3fef177f351a' ] ]

// update at 2026/12/29, for `puppeteer-core`, check browser version at: https://github.com/puppeteer/puppeteer/blob/main/packages/puppeteer-core/src/revisions.ts
const PPTR_VER = '25.19.0' // [ "v25.19.0", { "chrome": "158.0.8127.88", "firefox": "stable_161.0" } ] 
const RES_CHROME_HLSH = [ // `chrome-headless-shell` is smaller, faster, and need much less lib than `chromium`, check https://developer.chrome.com/blog/chrome-headless-shell
  [ 'https://storage.googleapis.com/chrome-for-testing-public/159.0.8154.112/linux64/chrome-headless-shell-linux64.zip', 'x/B3r5hVymPEGDftefmy3g==:md5:base64', 'chrome-hlsh-amd64.zip' ], // <amd64> chrome-headless-shell
  [ 'https://storage.googleapis.com/chrome-for-testing-public/159.0.8154.112/linux-arm64/chrome-headless-shell-linux-arm64.zip', 'sGOIiS7kdO0k6hJNp5OBvg==:md5:base64', 'chrome-hlsh-arm64.zip' ], // <arm64> chrome-headless-shell
]
// update at 2026/12/29, use official deb from mozilla
const RES_FIREFOX = [
  [ 'https://packages.mozilla.org/apt/pool/mozilla/firefox_162.0~build1_amd64_55b2873fb74d71833a7dfb091e867d21.deb', '1f99aa573aaa082cfd5c6491e5aee5c67fce64378f46446164e96c0e9960b9ff' ], // <amd64> firefox
  [ 'https://packages.mozilla.org/apt/pool/mozilla/firefox_162.0~build1_arm64_9364fe1c879b224c27da04552ad7cd02.deb', 'b0d731c7ef0c5427f276fae25f655ad5f7c21e09972366770e7904a8e76f7140' ], // <arm64> firefox
]

// update at 2026/12/29, use official deb from ubuntu
const RES_MYSQL80 = [
  [ 'https://archive.ubuntu.com/ubuntu/pool/main/m/mysql-8.0/mysql-client-core-8.0_8.0.46-0ubuntu0.24.04.6_amd64.deb', '0e53a8375b38021ca02c412f0d3028e649bc7a405a248ddfb3a923cca344a622' ], // <amd64> mysql-client-core-8.0
  [ 'https://ports.ubuntu.com//////////pool/main/m/mysql-8.0/mysql-client-core-8.0_8.0.46-0ubuntu0.24.04.6_arm64.deb', '06c16838670a1fc5c0f857c10ff14edf751b42f6bbb0ee236d3d0e4d0596e325' ], // <arm64> mysql-client-core-8.0
  [ 'https://archive.ubuntu.com/ubuntu/pool/main/i/icu/libicu74_74.2-1ubuntu3.3_amd64.deb', '8f7ffb2b03dbad52edd6244b80ea17a08c6ac72852a0755c799cfa0ad29548d0' ], // <amd64> libicu74
  [ 'https://ports.ubuntu.com//////////pool/main/i/icu/libicu74_74.2-1ubuntu3.3_arm64.deb', 'a5abce487148a526b674ada9f9e01506055d5f66ff3dcc540cb0c507d8cd1b73' ], // <arm64> libicu74
  [ 'https://archive.ubuntu.com/ubuntu/pool/main/m/mysql-8.0/mysql-server-core-8.0_8.0.46-0ubuntu0.24.04.6_amd64.deb', 'e4428416ee86725fceaa253fc86aca3a48230a42b760ff17b3e2a874753a52c1' ], // <amd64> mysql-server-core-8.0
  [ 'https://ports.ubuntu.com//////////pool/main/m/mysql-8.0/mysql-server-core-8.0_8.0.46-0ubuntu0.24.04.6_arm64.deb', 'dada9a5eff4e14d8cb057a59af9e079ce4578f29fa1752440d964fb0f53faf21' ], // <arm64> mysql-server-core-8.0
]

// update at 2026/11/24, use official deb from postgresql.org
const RES_PGSQL18 = [
  [ 'https://ftp.postgresql.org/pub/repos/apt/pool/main/p/postgresql-19/libpq5_19.0-2.pgdg13+1_amd64.deb', '59bbd0c699f9f08567afbfe080d8db70b386a27562e0f3b47a214e7a39ee40ac' ], // <amd64> libpq5
  [ 'https://ftp.postgresql.org/pub/repos/apt/pool/main/p/postgresql-19/libpq5_19.0-2.pgdg13+1_arm64.deb', 'e411d9edde557bb9f8cd4ca527ea52105116ee22c08d1d0dbc108216001247da' ], // <arm64> libpq5
  [ 'https://ftp.postgresql.org/pub/repos/apt/pool/main/p/postgresql-common/postgresql-client-common_297.pgdg13+1_all.deb', '450b72119c9169656a4043daca9a80c31eea60e4921f42b4657d68c3886a3d4a' ], // <all> postgresql-client-common
  [ 'https://ftp.postgresql.org/pub/repos/apt/pool/main/p/postgresql-18/postgresql-client-18_18.7-1.pgdg13+5_amd64.deb', '7fe43472fc8eb12f7d3f376fcb2c809f659c3d5722e4d13dd8834066cd6a289b' ], // <amd64> postgresql-client-18
  [ 'https://ftp.postgresql.org/pub/repos/apt/pool/main/p/postgresql-18/postgresql-client-18_18.7-1.pgdg13+5_arm64.deb', '8f563ae7befe5075bab5599d46b6528b816c8f9aba3cae08dea29385348ee38a' ], // <arm64> postgresql-client-18
  [ 'https://ftp.postgresql.org/pub/repos/apt/pool/main/p/postgresql-common/postgresql-common_297.pgdg13+1_all.deb', '4a0a08e28828a1dd2545b7484ec814e656e032ff4eea6c82881f903a0cee68a7' ], // <all> postgresql-common
  [ 'https://ftp.postgresql.org/pub/repos/apt/pool/main/p/postgresql-18/postgresql-18_18.7-1.pgdg13+5_amd64.deb', 'c3c67b3eff04872768ba8f001dfd1c71486ec0f0c77d67afc0fe7943930ce3c7' ], // <amd64> postgresql-18
  [ 'https://ftp.postgresql.org/pub/repos/apt/pool/main/p/postgresql-18/postgresql-18_18.7-1.pgdg13+5_arm64.deb', '79d0ac26c6fdf39e1bb16d746109e8a94e78e09f4b8039beec596e27ab41652b' ], // <arm64> postgresql-18
]

// update at 2026/12/29, from: https://hub.docker.com/r/valkey/valkey/tags?name=9.1
const IMG_VALKEY9 = 'valkey/valkey:9.1.5-trixie'

module.exports = {
  RES_CORE_DEB13,

  RES_NODE,
  RES_NGINX,
  RES_GO,
  RES_F_BIT_DEB13,

  RES_RUBY3,

  PPTR_VER, RES_CHROME_HLSH, RES_FIREFOX,

  RES_MYSQL80, RES_PGSQL18, IMG_VALKEY9,
}
