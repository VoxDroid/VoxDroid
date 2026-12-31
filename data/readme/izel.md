<p align="center">
  <a href="https://voxdroid.github.io/izel/">
    <img src="docs/assets/readme_banner.png" alt="Izel Programming Language — Glacial Monograph Banner" width="100%" />
  </a>
</p>

<p align="center">
  <a href="https://voxdroid.github.io/izel/"><img src="https://img.shields.io/badge/website-voxdroid.github.io%2Fizel-1B68CE?style=flat-square" alt="Website" /></a>
  <a href="https://voxdroid.github.io/izel/playground/"><img src="https://img.shields.io/badge/playground-WASM%20Live-0F1B2E?style=flat-square" alt="WASM Playground" /></a>
  <a href="https://github.com/VoxDroid/izel/releases/latest"><img src="https://img.shields.io/github/v/release/VoxDroid/izel?style=flat-square&color=1B68CE&label=release" alt="Latest Release" /></a>
  <a href="https://github.com/VoxDroid/izel/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/VoxDroid/izel/ci.yml?branch=main&style=flat-square&label=ci" alt="CI Status" /></a>
  <a href="https://github.com/VoxDroid/izel/actions/workflows/ci.yml"><img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fvoxdroid.github.io%2Fizel%2Fbadges%2Fcoverage.json&style=flat-square" alt="LCOV Coverage" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/VoxDroid/izel?style=flat-square&color=475569" alt="MIT License" /></a>
</p>

---

**Izel** is a statically typed, ahead-of-time compiled systems programming language implemented in Rust, targeting **LLVM 17** and **WebAssembly**. It unifies lexical algebraic effect rows, zero-cost proof-carrying witnesses, and deterministic region-scoped zone arenas in a single 22-crate compiler toolchain.

**[Website](https://voxdroid.github.io/izel/)** &middot; **[The Izel Book](https://voxdroid.github.io/izel/docs/)** &middot; **[Normative Spec](https://voxdroid.github.io/izel/spec/)** &middot; **[35 Examples](https://voxdroid.github.io/izel/examples/)** &middot; **[WASM Playground](https://voxdroid.github.io/izel/playground/)** &middot; **[Roadmap to v1.0](docs/ROADMAP_TO_V1.md)** &middot; **[Research Monograph (v0.4.0 PDF)](https://voxdroid.github.io/izel/papers/Izel_Technical_Monograph_v0.4.0.pdf)** &middot; **[Monograph (v0.4.0 DOCX)](https://voxdroid.github.io/izel/papers/Izel_Technical_Monograph_v0.4.0.docx)**

---

## Core Language Mechanisms

<table>
  <tr>
    <td width="33%" align="center" valign="top">
      <img src="docs/assets/plate_effects.png" alt="Fig. 01 — Algebraic Effects" width="100%" />
      <br />
      <strong>01 · Algebraic Effects</strong>
      <br />
      <sub>Track side effects in signatures (<code>! IO</code>) and discharge capabilities cleanly with lexical <code>handle</code> blocks.</sub>
    </td>
    <td width="33%" align="center" valign="top">
      <img src="docs/assets/plate_witness.png" alt="Fig. 02 — Proof-Carrying Witnesses" width="100%" />
      <br />
      <strong>02 · Proof Witnesses</strong>
      <br />
      <sub>Construct <code>Witness&lt;T&gt;</code> proofs via <code>@proof</code> functions to enforce invariants statically with zero runtime cost.</sub>
    </td>
    <td width="33%" align="center" valign="top">
      <img src="docs/assets/plate_zones.png" alt="Fig. 03 — Zone Memory Arenas" width="100%" />
      <br />
      <strong>03 · Zone Arenas</strong>
      <br />
      <sub>Allocate short-lived graphs in lexical <code>zone</code> regions with O(1) deterministic reclamation and MIR borrow checking.</sub>
    </td>
  </tr>
</table>

### Quick Syntax Preview

```iz
draw std/io

shape DemoWitness {}

@proof forge prove_shape() -> Witness<DemoWitness> {
    Witness::<DemoWitness>::new()
}

forge verified_metric(n: i32, _w: Witness<DemoWitness>) -> i32 {
    give n - 3
}

forge main() -> int {
    let w = prove_shape()
    println_int(verified_metric(103, w))
    give 0
}
```

---

## Compiler & Toolchain Architecture

Every compilation phase lives in its own isolated Rust crate with **100.00% LLVM Functions, Branches, Lines & Regions coverage (99.9% LCOV floor + literal 100.00% F/B/L/R branch-coverage gate)**:

| Stage | Crates | Responsibility |
| :--- | :--- | :--- |
| **01 · Frontend** | `izel_span`, `izel_lexer`, `izel_parser`, `izel_diagnostics`, `izel_session`, `izel_proc_macro` | Lossless source spans, tokenization, recursive-descent AST, `DiagnosticBag`, compiler session config, proc-macro attributes |
| **02 · Semantic & HIR** | `izel_ast_lower`, `izel_hir`, `izel_resolve`, `izel_typeck`, `izel_query` | Ward/module resolution, bidirectional type inference, effect rows, witness checking, incremental cycle-detecting query DB |
| **03 · MIR & Analysis** | `izel_mir`, `izel_borrow`, `izel_opt` | Control-flow graph lowering, move/borrow enforcement across wards, copy propagation, constant folding, CFG simplification, DCE, inlining, LICM, TCO, SROA, GVN |
| **04 · Codegen, Stdlib & Tooling** | `izel_codegen`, `izel_driver`, `izel_std`, `izel_lsp`, `izel_fmt`, `izel_lint`, `izel_doc`, `izel_pm` | LLVM 17 native codegen, CLI driver (`izelc`), standard library crate, Language Server, formatter, multi-pass AST linter, Markdown/HTML doc generator, package manager |

---

## Quick Install (Prebuilt Binaries)

Install `izelc` and `izel` directly from GitHub Releases without building LLVM from source:

```bash
# Linux (x86_64 / aarch64) & macOS (Apple Silicon)
curl -fsSL https://raw.githubusercontent.com/VoxDroid/izel/main/install.sh | bash
```

```powershell
# Windows (x86_64 PowerShell)
irm https://raw.githubusercontent.com/VoxDroid/izel/main/install.ps1 | iex
```

Start an interactive session or evaluate an expression immediately:

```bash
izel repl
izel repl --eval "20 + 22"
```

Add Git-URL dependencies directly in `Izel.toml` with lockfile v2 SHA-256 verification:

```toml
[dependencies]
http_utils = { git = "https://github.com/VoxDroid/izel-http.git", tag = "v0.1.0" }
```

---

## Prerequisites & Build

- **Rust toolchain** (workspace default in `rust-toolchain.toml`)
- **LLVM 17** (`llvm-config`, `clang`, `lld`) and `cmake`

```bash
# macOS setup
brew install llvm@17 cmake

# Validate system dependencies & build workspace
bash tools/ci/check_system_deps.sh
bash tools/ci/with_llvm_env.sh cargo build --workspace
```

### Compile, Run, and Format

```bash
# Compile and execute natively via LLVM 17
bash tools/ci/with_llvm_env.sh cargo run -p izel_driver -- examples/hello.iz --run

# Format an Izel source file
cargo run -p izel_driver -- fmt examples/hello.iz

# Run a verified sample application
bash tools/ci/with_llvm_env.sh cargo run -p izel_driver -- sample_applications/001_sieve_of_eratosthenes.iz --run

# Create and build a package with izel_pm
cargo run -p izel_pm -- new demo --bin
cd demo && ../target/debug/izel build
```

---

## Validation & Quality Gates

```bash
pre-commit run --all-files
cargo fmt --all -- --check
bash tools/ci/with_llvm_env.sh cargo clippy --workspace --all-targets -- -D warnings
bash tools/ci/with_llvm_env.sh cargo test --workspace
```

---

## Examples & 100 Sample Applications

- **Feature examples** (`examples/`): [`examples/README.md`](examples/README.md) — includes `showcase_pipeline.iz`, `advanced_witness_pipeline.iz`, `advanced_zone_arena.iz`, `advanced_shapes_ward.iz`, `effects_valid.iz`, `contracts_valid.iz`, `witness_valid.iz`, `zones_valid.iz`, and negative diagnostic fixtures (`borrow_error.iz`, `move_error.iz`).
- **100 Sample Applications** (`sample_applications/`): 100 real algorithms, data structures, graphs, DP, numerical/SIMD kernels, parsers, simulations, and Izel core feature programs (`zone`, `@proof`/`Witness<T>`, `std/fs`, `flow`/`tide`) verified 100/100 with `izelc --run`. Start with [`sample_applications/README.md`](sample_applications/README.md) or browse them online at **[voxdroid.github.io/izel/examples](https://voxdroid.github.io/izel/examples/)**.

---

## Browser Playground (WASM)

Live static WASM playground: **[https://voxdroid.github.io/izel/playground/](https://voxdroid.github.io/izel/playground/)**

Build and run locally with `/api/run` JIT execution:

```bash
cd tools/playground
rustup target add wasm32-unknown-unknown
cargo install wasm-bindgen-cli --locked
npm install
npm run build:wasm
npm run serve
```

### `std/io` Runtime Cookbook

```iz
draw std/io

forge main() -> int {
    let payload = try_read_file("input.txt")

    given io_last_status_ok() {
        println(payload)
        free_str(payload)
        give 0
    }

    free_str(payload)
    println(io_last_error_kind_name())
    give 1
}
```

Binary-safe hex roundtrip:

```iz
draw std/io

forge main() -> int {
    write_file_bytes_hex("blob.bin", "000102ff")
    let encoded = read_file_bytes_hex("blob.bin")
    println(encoded)
    free_str(encoded)
    give 0
}
```

---

## Stage-3 Fixed-Point Self-Hosting (`v0.112.0`)

Izel's pure-Izel compiler ([`compiler/izelc.iz`](compiler/izelc.iz), 3,231 lines) compiles itself to native LLVM IR and links standalone executables via `native_link_ll`, achieving **bit-for-bit fixed-point convergence** across Stages 3, 4, and 5 (`stage3.ll == stage4.ll == stage5.ll`):

| Stage | Compiler | Input | Output | Verification |
| :--- | :--- | :--- | :--- | :--- |
| **Stage 1 → 2** | Rust `izelc -O3` | `compiler/izelc.iz` | `izelc_stage2` (native ELF) | Compiles multi-function Izel + runtime |
| **Stage 2 → 3** | `izelc_stage2` | `compiler/izelc.iz` | `stage3.ll` + `izelc_stage3` (118 KB) | 2,471 statements compiled |
| **Stage 3 → 4 → 5** | `izelc_stage3` | `compiler/izelc.iz` | `stage4.ll` == `stage5.ll` | **SHA-256 bit-for-bit identical to `stage3.ll`** |

Supported by the pure-Izel Stage-3 compiler (verified end-to-end by [`tools/bootstrap/stage3_suite.sh`](tools/bootstrap/stage3_suite.sh)):
- **Control Flow & Pattern Matching**: `while`, `for i in start..end` / `..=`, `break`, `next`/`continue`, `given`/`else given`/`else` ladders, and `branch`/`match` with wildcard `_` arms.
- **Data Structures & Expressions**: Collision-free 32-slot `shape` fields with chained `.field` / `.field[idx]` reads & mutable assignment (`=`, `+=`, `-=`, `*=`), `[e0, e1, ...]` array literals, Stage-1-aligned precedence for short-circuit `&&`/`||`, bitwise `& | ^ << >>`, unary `!`, `~`, `-`, and full 64-bit decimal, hex (`0x`), binary (`0b`), and underscore-separated literals (60/60 CI-gated suite).
- **Systems & Numerics**: Native IEEE-754 `f64` builtins, Zone Arenas, `str_eq`, `mem_zero`, and single-command multi-file native linking (`izelc_stage3 main.iz out.ll -m mod.iz -o out_bin`).

Reproduce the full Stage-1 → Stage-5 fixed-point bootstrap and Stage-3 verification suite locally:

```bash
bash tools/bootstrap/self_host_bootstrap.sh --execute
bash tools/bootstrap/stage3_suite.sh
```

---

## Live Benchmarks (`v0.112.0` + Blood Challenger)

Measured back-to-back on `Intel(R) Xeon(R) 6985P-C` (2 vCPUs, Linux x86_64, AVX-512F + FMA) via `python3 benchmarks/run_benchmarks.py`.
Raw telemetry: [`benchmarks/results.json`](benchmarks/results.json) &middot; Full report: [`benchmarks/RESULTS.md`](benchmarks/RESULTS.md) &middot; Dynamic chart: [`docs/assets/benchmark_chart.png`](docs/assets/benchmark_chart.png).

**Result: 11 / 14 #1 Fastest Overall** across 5 compiled systems languages (**Izel `0.112.0 -O3`, C `gcc 12.2 -O3`, C++20 `g++ 12.2 -O3`, Rust `1.100.1 -O3`, Go `1.19.8`**) + **Python 3.11.2**:
- **14 / 14 clean sweep** over **Python 3.11.2**
- **12 / 14** over **C++20 (`g++ 12.2 -O3`)** and **12 / 14** over **Go (`1.19.8`)**
- **11 / 14** over **C (`gcc 12.2 -O3`)** and **11 / 14** over **Rust (`1.100.1 -O3`)**
- **Binary Footprint & Compile Speed (`fib32` AOT)**: Izel `-O3 --strip` produces a **`14,480 B` (14.1 KiB)** standalone binary in **`35.52 ms`** — matching `gcc -O3 -s` (`14,480 B` in `56.18 ms`) and **23.3× lighter** / **2.11× faster to compile** than `rustc -O -C strip=symbols` (`337,384 B` in `156.10 ms`).
- **Blood Language Challenger (`benchmarks/blood_challenger.py`)**: Auto-detects local `blood` binaries (`anomalyco/blood` & `jkindrix/blood`) across 6 parity kernels (`fib32`, `loop_5m`, `tribonacci_26`, `collatz_100k`, `xorshift_10m`, `fp_sqrt_10m`) and compares against published `anomalyco/blood` v0.0.17 reference metrics (`115 KiB` binary — Izel is **~8.13× lighter** at `14.1 KiB`, `0.98×` vs `clang-23 -O3` on `clbg-kernels`, `77.84 ms` incremental leaf check).

| Domain / Benchmark | Izel (`0.112.0 -O3`) | C (`gcc 12`) | C++20 (`g++ 12`) | Rust (`1.100.1`) | Go (`1.19.8`) | Python 3.11 | Rank |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| **01 · Recursion (fib32)** | **2.88 ms** | 7.60 ms | 7.52 ms | 12.83 ms | 16.73 ms | 452.54 ms | **#1 · 2.61× vs C++** |
| **02 · Int Loop (5M)** | **4.23 ms** | 10.15 ms | 10.82 ms | 6.22 ms | 10.84 ms | 507.17 ms | **#1 · 1.47× vs Rust** |
| **03 · Bitwise PRNG (10M)** | **17.10 ms** | 16.48 ms | 32.02 ms | 16.45 ms | 38.00 ms | 8327.88 ms | **#3** (Rust 16.45 ms) |
| **04 · Prime Sieve (1M)** | **6.58 ms** | 7.94 ms | 5.32 ms | 8.78 ms | 6.04 ms | 99.78 ms | **#3** (C++ 5.32 ms) |
| **05 · FP64 Sqrt (10M)** | **48.11 ms** | 47.69 ms | 31.95 ms | 42.84 ms | 32.83 ms | 1477.07 ms | **#5** (C++ 31.95 ms) |
| **06 · Zone Arena (1M)** | **7.26 ms** | 48.02 ms | 61.05 ms | 78.24 ms | 64.09 ms | 747.38 ms | **#1 · 6.61× vs C** |
| **07 · SIMD f64x8 FMA Dot (4M)** | **34.43 ms** | 78.02 ms | 148.63 ms | 92.59 ms | 67.81 ms | 1438.86 ms | **#1 · 1.97× vs Go** |
| **08 · Self-Host Lexer (1MB)** | **8.22 ms** | 31.53 ms | 33.88 ms | 28.75 ms | 38.89 ms | 411.62 ms | **#1 · 3.50× vs Rust** |
| **09 · Collatz (100k)** | **25.60 ms** | 30.81 ms | 33.91 ms | 31.98 ms | 63.55 ms | 1245.95 ms | **#1 · 1.20× vs C** |
| **10 · Stage-3 Compiler → IR** | **3.91 ms** | 58.90 ms | 116.02 ms | 75.71 ms | 9220.66 ms | 47.47 ms | **#1 · 12.14× vs Python** |
| **11 · 3-Way Rec (trib26)** | **0.62 ms** | 2.98 ms | 6.99 ms | 8.08 ms | 14.03 ms | 246.19 ms | **#1 · 4.81× vs C** |
| **12 · Zone Binary Tree (2.6M)** | **18.15 ms** | 56.20 ms | 112.02 ms | 52.30 ms | 235.16 ms | 1055.49 ms | **#1 · 2.88× vs Rust** |
| **13 · SIMD Matmul (256×256)** | **8.75 ms** | 16.38 ms | 17.99 ms | 19.41 ms | 24.14 ms | 839.62 ms | **#1 · 1.87× vs C** |
| **14 · SIMD FIR Conv1D (2M)** | **23.29 ms** | 21.36 ms | 40.51 ms | 9.73 ms | 30.29 ms | 509.33 ms | **#3** (Rust 9.73 ms) |

**100-App Suite (compile + JIT)**: **2.949 s** (`100/100` passing &middot; **29.49 ms/app** &middot; **33.91 apps/sec**).

> **Methodology & Fairness Disclosures**: All native binaries were compiled at `-O3` (`-C opt-level=3` for Rust) on the same host in the same run; each benchmark reports median wall-clock time across adaptive run counts (`7` for fast native runs, `3–5` for slower native runs, and `1–5` for Python — exact per-run counts live in `benchmarks/results.json`). Stdout checksum verification runs across all languages on the 13 compute benchmarks. Two architectural differences are explicitly noted: (1) Izel `-O3` propagates host `target-cpu` (`AVX-512F + FMA` on this Xeon host) automatically, whereas C (`gcc 12 -O3`), C++20 (`g++ 12 -O3`), and Rust (`1.100.1 -O3`) use portable baseline `-O3` without `-march=native` / `-C target-cpu=native`; (2) `zone_arena_1m` and `zone_tree_2m` benchmark Izel's built-in O(1) scoped zone arena against standard heap allocation in the challenger implementations.

## Documentation, Editor Support & Assets

- **Online Documentation**: [The Izel Book](https://voxdroid.github.io/izel/docs/) &middot; [Normative Spec](https://voxdroid.github.io/izel/spec/)
- **Repository Docs**: `docs/book/`, `docs/spec/`, `docs/reference/`, `docs/project_overview.md`
- **VS Code Extension**: `tools/grammar/vscode-izel` (`npm install && npm run package`)
- **Blender Asset Pipeline**: All 2D icons and architectural studio plates are reproducibly generated via `blender --background --python tools/assets/render_blender_assets.py -- --mode all --out docs/assets`


## Academic & Technical Foundations

Izel's design synthesizes established results from programming-language theory and systems compilation:

- **Algebraic Effects & Handlers**: G. Plotkin & M. Pretnar, *Handlers of Algebraic Effects* (ESOP 2009) — [PDF](https://homepages.inf.ed.ac.uk/gdp/publications/Effect_Handlers.pdf); D. Leijen, *Type Directed Compilation of Row-Typed Algebraic Effects* (POPL 2017) — [Microsoft Research](https://www.microsoft.com/en-us/research/publication/type-directed-compilation-row-typed-algebraic-effects/).
- **Proof-Carrying Code**: G. C. Necula, *Proof-Carrying Code* (POPL 1997) — [PDF](https://homes.cs.washington.edu/~mernst/teaching/6.893/readings/necula-popl97.pdf).
- **Region-Based Memory Management**: M. Tofte & J.-P. Talpin, *Region-Based Memory Management* (Information and Computation 132(2), 1997) — [PDF](https://web.cs.ucla.edu/~palsberg/tba/papers/tofte-talpin-iandc97.pdf); D. Grossman et al., *Region-Based Memory Management in Cyclone* (PLDI 2002) — DOI `10.1145/512529.512563`.
- **Ownership & Alias Safety**: R. Jung et al., *RustBelt: Securing the Foundations of the Rust Programming Language* (POPL 2018) — [PDF](https://people.mpi-sws.org/~dreyer/papers/rustbelt/paper.pdf).
- **LLVM & WebAssembly Backends**: C. Lattner & V. Adve, *LLVM: A Compilation Framework for Lifelong Program Analysis & Transformation* (CGO 2004) — [LLVM](https://llvm.org/pubs/2004-01-30-CGO-LLVM.html); A. Haas et al., *Bringing the Web up to Speed with WebAssembly* (PLDI 2017) — [Google Research](https://research.google/pubs/bringing-the-web-up-to-speed-with-webassembly/).

For the full technical study, compiler metrics, and formal evaluation, download the **[Izel Technical Monograph (PDF)](https://voxdroid.github.io/izel/papers/Izel_Technical_Monograph_v0.4.0.pdf)** or **[Word Edition (DOCX)](https://voxdroid.github.io/izel/papers/Izel_Technical_Monograph_v0.4.0.docx)**.

## License

MIT — see [LICENSE](LICENSE).
