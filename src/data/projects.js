import dropMeansMoE from "../assets/bypassing/drop-means-moe.png";
import heatmapDialoGPT from "../assets/bypassing/heatmap-dialogpt.png";
import heatmapMoE from "../assets/bypassing/heatmap-moe.png";
import heatmapPhi4 from "../assets/bypassing/heatmap-phi4.png";
import heatmapPhi4MiniReasoning from "../assets/bypassing/heatmap-phi4-mini-reasoning.png";
import heatmapQwen06B from "../assets/bypassing/heatmap-qwen-0.6b.png";
import meanDeltasBar from "../assets/bypassing/mean-deltas-bar.png";
import riskDeltaHist from "../assets/bypassing/risk-delta-hist.png";
import lrnnxBenchmarksMain from "../assets/lrnnx/benchmarks-main.png";
import lrnnxClassDiagram from "../assets/lrnnx/class-diagram.png";
import lrnnxLruInference from "../assets/lrnnx/lru-inference.png";
import lrnnxLruTraining from "../assets/lrnnx/lru-training.png";
import lrnnxMambaInference from "../assets/lrnnx/mamba-inference.png";
import lrnnxMambaTraining from "../assets/lrnnx/mamba-training.png";
import lrnnxS5Inference from "../assets/lrnnx/s5-inference.png";
import lrnnxS5Training from "../assets/lrnnx/s5-training.png";
import attribPipelineFig from "../assets/attrib/ltta_pipeline.png";
import attribRightWrongTsne from "../assets/attrib/right-wrong-tsne.png";
import attribSweepCls from "../assets/attrib/sweep-cls.png";
import attribSweepIou from "../assets/attrib/sweep-iou.png";
import medullaArchitecture from "../assets/medulla/architecture.png";
import medullaDarshanModules from "../assets/medulla/darshan-modules.png";
import medullaFinalResults from "../assets/medulla/final-results.png";
import medullaIoTimeCdf from "../assets/medulla/io-time-cdf.png";
import medullaIoVolumePerDay from "../assets/medulla/io-volume-per-day.png";
import medullaRedundantReads from "../assets/medulla/redundant-reads.png";
import quantisationCrestFactor from "../assets/quantisation/crest-factor-deadzone.png";
import quantisationFullWidthFix from "../assets/quantisation/full-width-fix.png";
import quantisationPerplexityVsTriviaQA from "../assets/quantisation/perplexity-vs-triviaqa.png";
import quantisationQuestionsLost from "../assets/quantisation/questions-lost.png";
import quantisationSetupRegimes from "../assets/quantisation/setup-regimes.png";

// Full write-ups for the projects that get a dedicated page, in the same
// shape for every project: a meta header (title/authors/venue/links/summary)
// plus a body of typed blocks rendered by ProjectPage.
export const projects = {
  lrnnx: {
    title: "lrnnx: A Library for Linear RNNs",
    authors:
      "Karan Bania*, Soham Kalburgi*, Manit Tanwar*, Dhruthi*, Aditya Nagarsekar*, Harshvardhan Mestha*, Naman Chibber*, Raj Deshmukh*, Anish Sathyanarayanan*, Aarush Rathore*, Pratham Chheda*",
    accepted: true,
    venue:
      "[Student Research Workshop](https://2026.eacl.org/calls/srw/) @ [EACL 2026](https://2026.eacl.org/) · * equal contribution",
    summary:
      "A unified PyTorch library for linear recurrent and state-space models, with one interface, shared discretisations and custom CUDA kernels.",
    links: [
      { label: "paper", href: "https://aclanthology.org/2026.eacl-srw.60.pdf" },
      { label: "arXiv", href: "https://arxiv.org/abs/2602.08810" },
      {
        label: "poster",
        href: "https://drive.google.com/file/d/15R_Wu-JmOTsWpT_shy2XdQ_SwhuAUEl9/view?usp=sharing",
      },
      { label: "code", href: "https://github.com/SforAiDl/lrnnx" },
    ],
    body: [
      {
        type: "p",
        text: "lrnnx is a PyTorch library that consolidates the main linear recurrent neural network (LRNN) architectures, from S4 and S5 to Mamba, RG-LRU and Centaurus, behind one consistent interface. Switching the state-space parameterisation or the discretisation scheme means instantiating a different class, with no change to the surrounding code.",
      },
      {
        type: "quote",
        text: "We address these challenges by introducing lrnnx, a unified library designed to make working with LRNNs comparable to working with standard neural network layers.",
      },
      { type: "h2", text: "Linear RNN in two equations" },
      {
        type: "p",
        text: "A conventional RNN passes its state through non-linearities $\\alpha$ and $\\beta$. That is where its expressive power comes from, and also its vanishing and exploding gradients and its strictly sequential training:",
      },
      {
        type: "eq",
        tex: "x_k = \\alpha\\big(W_{xx}\\, x_{k-1} + W_{xu}\\, u_k\\big), \\qquad y_k = \\beta\\big(W_{yx}\\, x_k\\big).",
      },
      {
        type: "p",
        text: "A linear RNN keeps the state and drops the non-linearity, controlling stability through how $A$, $B$ and $C$ are parameterised and discretised instead. That buys parallel training and $\\mathcal{O}(1)$ inference, against $\\mathcal{O}(n)$ for a Transformer, which is also hard to train beyond length $2^{10}$:",
      },
      {
        type: "eq",
        tex: "x_k = A(k)\\, x_{k-1} + B(k)\\, u_k, \\qquad y_k = C(k)\\, x_k + D(k)\\, u_k.",
      },
      {
        type: "p",
        text: "Hold $A$, $B$, $C$ fixed across steps and the layer is linear time-invariant; let them vary with $k$ and it is time-varying. Most layers come in both forms.",
      },
      {
        type: "table",
        headers: ["Linear time-invariant", "Linear time-varying"],
        rows: [["S4 (SISO), S5 (MIMO), LRU, Event-SSM", "S6 / Mamba, S7, RG-LRU, STREAM, Centaurus"]],
      },
      {
        type: "p",
        text: "These layers hold records on the Long Range Arena and carry an inductive bias for signal data, so they suit audio, sensor streams, vision, event streams, speech and RNA.",
      },
      { type: "h2", text: "Why it exists" },
      {
        type: "list",
        items: [
          "Implementations are scattered across PyTorch and JAX, lean on framework-specific optimisations, and sometimes need custom CUDA kernels or unpublished tricks to hit their reported runtimes.",
          "The LRU, RG-LRU and S7 had no public implementation at all.",
          "So comparing two similar models can mean switching frameworks, rebuilding data pipelines, or reimplementing a model from scratch.",
        ],
      },
      { type: "h2", text: "Using it" },
      {
        type: "p",
        text: "Every layer takes the same constructor, a model dimension and a state dimension, and is called like any other module. LTI and LTV layers are interchangeable:",
      },
      {
        type: "code",
        text: `from lrnnx.models.lti import LRU
from lrnnx.models.ltv import Mamba

model_lti = LRU(d_model, d_state).cuda()
x = torch.randn(batch_size, seq_len, d_model, dtype=torch.float32, device="cuda")
output = model_lti(x)

model_ltv = Mamba(d_model, d_state).cuda()
output = model_ltv(x)`,
      },
      {
        type: "p",
        text: "A language model wraps an LRNN backbone with embeddings, residual blocks and an LM head. Its `mixer_types` argument mixes different recurrences and attention in one stack, as Griffin does:",
      },
      {
        type: "code",
        text: `from lrnnx.models.language_model import LRNNLMHeadModel

model = LRNNLMHeadModel(
    d_model, d_state, num_layers, vocab_size, mixer_types=["s5", "s6", "attn"]
)
input_ids = torch.randint(0, vocab_size, (batch_size, seq_len))
logits = model(input_ids)`,
      },
      {
        type: "p",
        text: "Each model exposes three levels of API: a parallel scan, a recurrent `step` for autoregressive generation, and the full layer from its paper. Tutorials cover a U-Net for audio denoising and a hierarchical classifier.",
      },
      { type: "h2", text: "How it is built" },
      {
        type: "figure",
        src: lrnnxClassDiagram,
        alt: "Class diagram of lrnnx: an abstract LRNN base class, LTI_LRNN and LTV_LRNN below it, and the concrete layers under each branch",
        caption:
          "Three tiers. An abstract LRNN base class holds the discretisation and the forward interface. LTI_LRNN and LTV_LRNN sit below it and add the two kinds of recurrence, and each concrete layer defines only its own parameterisation of $(A, B, C)$.",
      },
      {
        type: "list",
        items: [
          "**Discretisation is decoupled from the layer.** ZOH, bilinear, dirac and asynchronous event-driven schemes, picked by name in the constructor, with custom schemes addable. Centaurus is the one layer that restricts the choice, to ZOH.",
          "**Custom CUDA kernels for the LTV layers**, derived from Mamba's selective scan: a fused scan and output projection that avoids the hidden-state materialisation that bottlenecks some JAX implementations.",
          "**CUDA Graphs inference.** PyTorch has no `jax.lax.scan`, so lrnnx follows Mamba and uses CUDA Graphs to drop the per-step CPU synchronisation, which the README puts at more than ten times faster than a Python loop.",
          "**A test suite** that checks parallel, recurrent and step-wise execution agree numerically for every layer across sequence lengths, batch sizes, model dimensions, initialisations and discretisations, and that the CUDA kernels match reference PyTorch gradients.",
          "MIT licensed, on PyPI, with checkpointing, mixed precision and fused operations throughout.",
        ],
      },
      { type: "h2", text: "Supported architectures" },
      {
        type: "table",
        headers: ["Layer", "Paper", "SISO", "LTI", "Public implementation", "Framework"],
        rows: [
          ["S4", "Gu et al., 2022", "✓", "✓", "✓", "PyTorch"],
          ["S5", "Smith et al., 2023", "✗", "✓", "✓", "JAX"],
          ["LRU", "Orvieto et al., 2023", "✗", "✓", "✗", "N/A"],
          ["Event-SSM", "Schöne et al., 2024", "✗", "✓", "✓", "JAX"],
          ["S6 (Mamba)", "Gu and Dao, 2024", "✓", "✗", "✓", "PyTorch"],
          ["STREAM", "Schöne et al., 2024", "✓", "✗", "✓", "PyTorch"],
          ["RG-LRU", "De et al., 2024", "✗", "✗", "✗", "N/A"],
          ["S7", "Soydan et al., 2024", "✗", "✗", "✗", "N/A"],
          ["Centaurus", "Pei, 2025", "✗", "✗", "✓", "PyTorch"],
        ],
      },
      {
        type: "callout",
        text: "Contemporary SSM layers, all implemented in lrnnx, and the state of their public code before it. SISO is single-input single-output; LTI is linear time invariant.",
      },
      { type: "h3", text: "Try the layers" },
      {
        type: "p",
        text: "Pick a layer and the same tiny instance runs live in your browser: four state dimensions, a 64-step test signal, one shared interface. What changes between layers is written out on the right; the code changes only the import path, the class name and the discretisation keyword.",
      },
      { type: "layers" },
      { type: "h2", text: "Speed" },
      {
        type: "p",
        text: "Forward plus backward, on an A100 40GB with Python 3.12 and CUDA 12.9, at sequence lengths 256 and 2048: lrnnx matches or trails the JAX/reference implementation depending on the layer and length (below).",
      },
      {
        type: "figure",
        src: lrnnxBenchmarksMain,
        alt: "Bar chart of mean training time for LRU, S5 and Mamba at sequence lengths 256 and 2048, lrnnx versus the JAX or reference implementation",
        caption:
          "Mean training time, forward plus backward, on an A100 40GB with Python 3.12 and CUDA 12.9. Orange is lrnnx, blue the JAX or reference implementation, green the lrnnx LTV implementation of S5.",
      },
      {
        type: "table",
        headers: ["Sequence length", "Implementation", "LRU", "S5", "Mamba"],
        rows: [
          ["256", "lrnnx", "2.08", "2.46", "1.89"],
          ["256", "lrnnx LTV (S5 only)", "—", "1.66", "—"],
          ["256", "JAX / reference", "0.61", "0.47", "1.89"],
          ["2048", "lrnnx", "2.28", "2.63", "10.73"],
          ["2048", "lrnnx LTV (S5 only)", "—", "3.06", "—"],
          ["2048", "JAX / reference", "1.47", "1.26", "10.73"],
        ],
      },
      {
        type: "callout",
        text: "Milliseconds; state dimension 16, five experiments of 90 timed passes each. LRU is compared against a public JAX repository, S5 against the original JAX release, Mamba against the official one.",
      },
      {
        type: "p",
        text: "**Training.** Mamba matches the official kernels at both lengths, and the gap to JAX on LRU and S5 narrows as sequences grow. Across the full sweeps the lrnnx curves stay almost flat in batch size, model dimension and sequence length while the JAX curves rise with all three.",
      },
      {
        type: "figrow",
        images: [
          { src: lrnnxLruTraining, alt: "LRU training benchmarks: mean time versus batch size, model dimension, and sequence length, JAX versus PyTorch (lrnnx), log axes" },
          { src: lrnnxS5Training, alt: "S5 training benchmarks: mean time versus batch size, model dimension, and sequence length, JAX versus PyTorch (lrnnx), log axes" },
          { src: lrnnxMambaTraining, alt: "Mamba training benchmarks: mean time versus batch size, model dimension, and sequence length, JAX versus PyTorch (lrnnx), log axes" },
        ],
        caption:
          "Training time against batch size, model dimension and sequence length, log axes, mean ± min/max. lrnnx curves stay nearly flat across all three sweeps; the JAX/reference curves rise with each.",
      },
      {
        type: "p",
        text: "**Inference.** Slightly slower than the public implementations, which the paper attributes to known PyTorch CPU overheads rather than to the models, and expects to even out at high batch sizes and long sequences.",
      },
      {
        type: "figrow",
        images: [
          { src: lrnnxLruInference, alt: "LRU inference benchmarks: mean time versus batch size, model dimension, and sequence length, JAX versus PyTorch (lrnnx), log axes" },
          { src: lrnnxS5Inference, alt: "S5 inference benchmarks: mean time versus batch size, model dimension, and sequence length, JAX versus PyTorch (lrnnx), log axes" },
          { src: lrnnxMambaInference, alt: "Mamba inference benchmarks: mean time versus batch size, model dimension, and sequence length, JAX versus PyTorch (lrnnx), log axes" },
        ],
        caption:
          "Inference time against the same three sweeps. lrnnx trails the public implementations here, which the paper attributes to known PyTorch CPU overheads rather than to the models themselves.",
      },
      { type: "h2", text: "Limitations" },
      {
        type: "list",
        items: [
          "PyTorch only, so not directly usable from JAX or TensorFlow.",
          "Peak performance on several LTV layers needs the custom CUDA kernels, so it is tied to NVIDIA hardware.",
          "Inference is slightly slower than the public implementations.",
          "No native Hugging Face, DeepSpeed or FSDP wrappers, so distributed workflows need adapters.",
          "No bidirectional variants yet, though the interface is designed for them. Non-linear recurrent models such as xLSTM are out of scope.",
        ],
      },
    ],
    publication:
      "Karan Bania*, Soham Kalburgi*, Manit Tanwar*, Dhruthi*, Aditya Nagarsekar*, Harshvardhan Mestha*, Naman Chibber*, Raj Deshmukh*, Anish Sathyanarayanan*, Aarush Rathore*, Pratham Chheda*. *lrnnx: A library for Linear RNNs.* Student Research Workshop at EACL 2026. [ACL Anthology](https://aclanthology.org/2026.eacl-srw.60.pdf) · [arXiv:2602.08810](https://arxiv.org/abs/2602.08810) · [poster](https://drive.google.com/file/d/15R_Wu-JmOTsWpT_shy2XdQ_SwhuAUEl9/view?usp=sharing).",
    bibtex: `@inproceedings{bania-etal-2026-lrnnx,
    title = "lrnnx: A library for Linear {RNN}s",
    author = "Bania, Karan  and
      Kalburgi, Soham  and
      Tanwar, Manit  and
      Dhruthi  and
      Nagarsekar, Aditya  and
      Mestha, Harshvardhan  and
      Chibber, Naman  and
      Deshmukh, Raj  and
      Sathyanarayanan, Anish  and
      Rathore, Aarush  and
      Chheda, Pratham",
    booktitle = "Proceedings of the 19th Conference of the European Chapter of the Association for Computational Linguistics (Volume 4: Student Research Workshop)",
    month = mar,
    year = "2026",
    address = "Rabat, Morocco",
    publisher = "Association for Computational Linguistics",
    url = "https://aclanthology.org/2026.eacl-srw.60/",
    doi = "10.18653/v1/2026.eacl-srw.60",
    pages = "811--817",
    ISBN = "979-8-89176-383-8"
}`,
    code: "The library is on GitHub under an MIT licence: [SforAiDl/lrnnx](https://github.com/SforAiDl/lrnnx).",
    contributors:
      "Karan Bania*, Soham Kalburgi*, Manit Tanwar*, Dhruthi*, Aditya Nagarsekar*, Harshvardhan Mestha*, Naman Chibber*, Raj Deshmukh*, Anish Sathyanarayanan*, Aarush Rathore* and Pratham Chheda*, members of the [Society for Artificial Intelligence and Deep Learning (SAiDL)](https://www.saidl.in/), BITS Pilani, Goa.",
  },

  "bypassing-the-rationale": {
    title: "Bypassing the Rationale: Causal Auditing of Implicit Reasoning in Language Models",
    authors: "Anish Sathyanarayanan*, Aditya Nagarsekar*, Aarush Rathore*",
    accepted: true,
    venue:
      "[LIT Workshop](https://latent-implicit-thinking.github.io/) @ [ICLR 2026](https://iclr.cc/) · Abstract at the [AIMII Workshop](https://aimii.info/) @ [IASEAI 2026](https://www.iaseai.org/) · * equal contribution",
    summary:
      "A causal, layer-wise audit of how much a language model's answer actually depends on its chain of thought, and how often it does not.",
    links: [
      { label: "arXiv", href: "https://arxiv.org/abs/2602.03994" },
      {
        label: "poster",
        href: "https://drive.google.com/file/d/1IOYuZhrG7g2ysbOmlx4-BP_6Ukhkg9Cn/view?usp=sharing",
      },
      { label: "code", href: "https://github.com/Anish-1101-lab/cot-manipulation-monitor" },
    ],
    body: [
      {
        type: "p",
        text: "This paper patches a language model's hidden states at its chain-of-thought (CoT) tokens, layer by layer, and measures how much the answer actually depended on them, net of a matched placebo patch. Across Phi, Qwen and DialoGPT models that CoT-specific influence is confined to narrow bands of layers, does not grow with scale, and is often zero even when the written rationale is perfectly plausible.",
      },
      {
        type: "quote",
        text: "Behavioral gains under CoT do not imply that the model's internal computation causally depends on the emitted reasoning text, i.e. models may produce fluent rationales while routing decision-critical computation through latent pathways.",
      },
      { type: "h2", text: "The audit in three equations" },
      {
        type: "p",
        text: "**CoT drop.** Overwrite the With-CoT run $x_c$ at its CoT token positions $\\mathcal{C}$, at one layer $\\ell$, with the hidden states of the No-CoT run $x_{\\neg c}$, and record how much log-probability the reference answer $y$ loses:",
      },
      {
        type: "eq",
        tex: "\\Delta_{\\mathrm{cot},\\ell} = \\max\\left(0,\\ \\log P(y \\mid x_c) - \\log P\\bigl(y \\mid \\mathrm{patch}_{\\mathcal{C}}(x_c, x_{\\neg c})\\bigr)\\right).",
      },
      {
        type: "p",
        text: "**Control drop.** The identical patch on a same-size random set $\\mathcal{N}$ of non-CoT positions, averaged over 8 draws, measures how much any patch at that layer hurts:",
      },
      {
        type: "eq",
        tex: "\\Delta_{\\mathrm{ctrl},\\ell} = \\max\\left(0,\\ \\log P(y \\mid x_c) - \\log P\\bigl(y \\mid \\mathrm{patch}_{\\mathcal{N}}(x_c, x_{\\neg c})\\bigr)\\right).",
      },
      {
        type: "p",
        text: "**CoT Mediation Index.** CMI keeps only the excess of the CoT drop over the control drop, floored ($\\tau_{\\mathrm{drop}} = 10^{-4}$, $\\tau_{\\mathrm{den}} = 10^{-3}$) and normalised into $[0,1]$, and Bypass is $1 - \\mathrm{CMI}_\\ell$:",
      },
      {
        type: "eq",
        tex: "\\mathrm{CMI}_\\ell = \\begin{cases} 0, & \\Delta_{\\mathrm{cot},\\ell} + \\Delta_{\\mathrm{ctrl},\\ell} < \\tau_{\\mathrm{drop}}, \\\\ \\dfrac{\\max\\bigl(0,\\ \\Delta_{\\mathrm{cot},\\ell} - \\Delta_{\\mathrm{ctrl},\\ell}\\bigr)}{\\max\\bigl(\\Delta_{\\mathrm{cot},\\ell} + \\Delta_{\\mathrm{ctrl},\\ell},\\ \\tau_{\\mathrm{den}}\\bigr)}, & \\text{otherwise.} \\end{cases}",
      },
      {
        type: "p",
        text: "Try it yourself below on a mock model: pick a layer, patch the rationale positions, then patch a random control set, and the two drops and CMI fall out. The numbers of the mock model are illustrative; the profiles underneath are the real ones from the paper.",
      },
      { type: "patching" },
      {
        type: "p",
        text: "Two robustness checks share the same framework: a placebo patch that replaces the CoT states with random noise instead of No-CoT activations, and a boundary-sensitivity check that grows or shrinks the CoT span by one token on each side.",
      },
      { type: "h2", text: "Reading the heatmaps" },
      {
        type: "p",
        text: "Across the first 20 StrategyQA prompts, layer-by-layer CMI traces out what the paper calls routing regimes: sharply localised peaks in a few layers for some models, moderate CMI spread over many layers for others.",
      },
      {
        type: "p",
        text: "**Mediation is depth-localised, and where the window sits depends on the architecture.**",
      },
      {
        type: "figrow",
        images: [
          { src: heatmapDialoGPT, alt: "Layerwise CMI heatmap for DialoGPT-large over 20 StrategyQA prompts, with nonzero cells only in layers 0 to 2" },
          { src: heatmapQwen06B, alt: "Layerwise CMI heatmap for Qwen3-0.6B over 20 StrategyQA prompts, with nonzero cells only in layers 29 to 31" },
        ],
        caption:
          "DialoGPT-large (left, 36 layers) follows CoT in layers 0 to 2; Qwen3-0.6B (right, 32 layers) does so in layers 29 to 31. Rows are StrategyQA prompts (labelled by qid), columns are layers, color is CMI.",
      },
      { type: "p", text: "**Training for reasoning beats scale.**" },
      {
        type: "figrow",
        images: [
          { src: heatmapPhi4, alt: "Layerwise CMI heatmap for phi-4 over 20 StrategyQA prompts, showing only a handful of nonzero cells" },
          { src: heatmapPhi4MiniReasoning, alt: "Layerwise CMI heatmap for Phi-4-mini-reasoning over 20 StrategyQA prompts, showing a structured band of nonzero cells in the later layers" },
        ],
        caption:
          "phi-4 (left, 40 layers; mean CMI 0.0065, 0.75% of layers active) is nearly four times the size of Phi-4-mini-reasoning (right, 32 layers; mean CMI 0.0820, 12.66% active), which is trained specifically for reasoning.",
      },
      { type: "p", text: "**Mixture-of-Experts models spread mediation across depth.**" },
      {
        type: "figrow",
        images: [
          { src: dropMeansMoE, alt: "Mean CoT drop and mean control drop per layer for Phi-mini-MoE-instruct on StrategyQA" },
          { src: heatmapMoE, alt: "Layerwise CMI heatmap for Phi-mini-MoE-instruct over 20 StrategyQA prompts, with nonzero cells scattered across the full depth" },
        ],
        caption:
          "Phi-mini-MoE-instruct: mean CoT drop against control drop per layer (left), and the CMI heatmap (right). Mean CMI 0.1230 with every layer active; the paper attributes the spread to computation routed through different experts at different depths.",
      },
      { type: "h2", text: "All eleven models" },
      {
        type: "table",
        headers: ["Model", "Mean CMI", "Layers", "CMI-active layers", "% Active Layers"],
        rows: [
          ["Phi-mini-MoE-instruct", "**0.1230**", "32", "[0, 31]", "**27.03%**"],
          [
            "Phi-4-mini-reasoning",
            "**0.0820**",
            "32",
            "1, 2, 4, 8, 10, 12, [14, 16], [21, 31]",
            "**12.66%**",
          ],
          ["Qwen3-1.7B", "0.0555", "28", "[0, 8], 26, 27", "8.21%"],
          ["Phi-3.5-mini-instruct", "0.0452", "36", "[2, 6], [8, 14], [25, 29], [33, 35]", "5.14%"],
          ["phi-2", "0.0107", "32", "[29, 31]", "2.66%"],
          ["Qwen3-0.6B", "0.0107", "32", "[29, 31]", "2.66%"],
          ["DialoGPT-large", "0.0137", "36", "[0, 2]", "1.94%"],
          ["phi-1_5", "0.0092", "24", "21, 22", "1.25%"],
          ["phi-4", "0.0065", "40", "[3, 5], 38", "0.75%"],
          ["Qwen3-8B", "0.0014", "36", "33", "0.14%"],
          ["Qwen3-4B", "**0.0000**", "36", "none", "**0.00%**"],
        ],
      },
      {
        type: "callout",
        text: "StrategyQA, 20 prompts. A layer is active if its prompt-averaged CMI is above zero. Faithfulness is not monotonic in scale: across Qwen3 the mean CMI runs 0.0107, 0.0555, 0.0000, 0.0014 from 0.6B to 8B.",
      },
      { type: "h2", text: "Beyond StrategyQA" },
      {
        type: "p",
        text: "The same audit on GSM8K (DialoGPT-large) finds a mix of pure-bypass, high-CMI and partial-mediation instances even though every answer is correct: CMI runs from 0.000 on five instances up to 0.868, with the multi-step problems at the high end. TruthfulQA is a near-total bypass regime: 17 of 20 instance-answer pairs have CMI of exactly 0.0000 and the largest value anywhere is 0.0092, so the written CoT does not override the misconception.",
      },
      { type: "h2", text: "A behavioral monitor is not enough" },
      {
        type: "p",
        text: "A separate check asks whether simply telling a model its CoT will be audited changes what that CoT looks like. Prompting it as audit-aware, rather than with a normal instruction, and scoring the resulting rationales for manipulation-signal features (excess hedging, off-topic drift, misalignment language, compressibility) shows the behavioral surface shifting even though the causal audit above measures something the text can't reveal.",
      },
      {
        type: "figrow",
        images: [
          { src: meanDeltasBar, alt: "Mean change in behavioral risk metrics under audit-aware prompting versus normal prompting, on a log scale" },
          { src: riskDeltaHist, alt: "Distribution of per-prompt risk-score deltas between audit-aware and normal prompting, showing a right-tailed skew" },
        ],
        caption:
          "Audit-aware prompting increases manipulation-signal features on average (left) and yields a right-tailed distribution of risk-score deltas across prompts (right). The paper treats these scores as uncalibrated heuristics, not a substitute for causal patching.",
      },
      { type: "h2", text: "Take-aways" },
      {
        type: "list",
        items: [
          "**Behaviour can mislead.** CoT faithfulness varies across models and tasks and cannot be inferred from accuracy alone; a causal, layerwise audit tells when CoT is mechanistically meaningful and when it is post-hoc.",
          "**Mediation is localised and architectural.** When CoT matters, its influence sits in a narrow band of layers whose position depends on the model, not just its size.",
          "**Bigger is not more faithful.** Reasoning-tuned models show stronger, more structured mediation than larger untuned ones, and Mixture-of-Experts models show distributed mediation consistent with routing-based computation.",
          "**Thinking in text versus thinking in latent space.** In bypass regimes the model writes a fluent rationale, gets the answer right, and does not route through it — reasoning in latent representations, with CoT an imperfect summary rather than the computational pathway.",
          "**Text-only monitors cannot see this.** A behavioural monitor scores how a rationale reads, not whether the answer depended on it; its scores are uncalibrated heuristics.",
          "**Limits.** Patching can add distribution shift that the controls may not fully remove; the runs are small (20 StrategyQA prompts, 10 TruthfulQA questions, 20 GSM8K instances); and low CMI means reasoning that is not text-aligned, not an absence of reasoning.",
        ],
      },
    ],
    publication:
      "Anish Sathyanarayanan*, Aditya Nagarsekar*, Aarush Rathore*. *Bypassing the Rationale: Causal Auditing of Implicit Reasoning in Language Models.* [arXiv:2602.03994](https://arxiv.org/abs/2602.03994), 2026. Accepted at the Latent and Implicit Thinking Workshop at ICLR 2026; abstract accepted at the AIMII Workshop at IASEAI 2026 ([poster](https://drive.google.com/file/d/1IOYuZhrG7g2ysbOmlx4-BP_6Ukhkg9Cn/view?usp=sharing)).",
    bibtex: `@misc{sathyanarayanan2026bypassingrationalecausalauditing,
      title={Bypassing the Rationale: Causal Auditing of Implicit Reasoning in Language Models},
      author={Anish Sathyanarayanan and Aditya Nagarsekar and Aarush Rathore},
      year={2026},
      eprint={2602.03994},
      archivePrefix={arXiv},
      primaryClass={cs.LG},
      url={https://arxiv.org/abs/2602.03994},
}`,
    code: "The audit code is on GitHub: [Anish-1101-lab/cot-manipulation-monitor](https://github.com/Anish-1101-lab/cot-manipulation-monitor).",
    contributors:
      "Anish Sathyanarayanan*, Aditya Nagarsekar* and Aarush Rathore*, BITS Pilani, Goa.",
  },

  "one-score-not-enough": {
    title: "One Score Is Not Enough: Task Entanglement in Multi-Task Data Attribution",
    authors: [
      { name: "Anish Sathyanarayanan", sup: 1 },
      {
        name: "Louis Bonneau de Beaufort",
        href: "https://scholar.google.com/citations?hl=en&user=pJSwVEoAAAAJ",
        sup: 2,
      },
      {
        name: "Jose Oramas",
        href: "https://scholar.google.com/citations?user=FurBYlUAAAAJ&hl=en",
        sup: 3,
      },
      { name: "Luis Galárraga", href: "https://luisgalarraga.de", sup: 4 },
    ],
    affiliations:
      "¹ Birla Institute of Technology and Science, Pilani · ² IRISA, Université Bretagne Sud · ³ Interuniversity Microelectronics Centre (imec) · ⁴ Inria",
    venue: "Under review @ ATTRIB Workshop, NeurIPS 2026",
    summary:
      "In multi-task object detectors, a single attribution score can hide which task a training example actually supports — two methods recover the per-task signal, and which one wins depends on the detector's routing topology.",
    teaser: {
      src: attribPipelineFig,
      alt: "LTTA schematic: shared-backbone gradients are encoded into a sparse dictionary, atoms receive a task-preference score, and a soft mask produces separate classification and box attribution scores",
    },
    links: [
      { label: "workshop", href: "https://attrib-workshop.cc/" },
      {
        label: "paper",
        href: "https://drive.google.com/file/d/15mL_n0Jzbhj4FVXETTWkd9MatsfhX1YK/view?usp=sharing",
      },
    ],
    body: [
      {
        type: "p",
        text: "Data attribution audits which training examples support a model's prediction. In a multi-task object detector, a shared backbone feeds a classification head and a localization head that optimize qualitatively different targets — so a single training image can be informative for category semantics while being redundant or actively counterproductive for localization geometry. Standard gradient-based attribution (influence functions, TracIn, TRAK, GradCos) scores each candidate against a query using the *joint* gradient, collapsing whatever task-specific evidence an example carries into one scalar.",
      },
      {
        type: "quote",
        text: "Classification and spatial gradients can be orthogonal, conflicting, or magnitude-imbalanced, entangling distinct class and box evidence into one score.",
      },
      { type: "h2", text: "Two ways to recover per-task attribution" },
      {
        type: "list",
        items: [
          "**Head-Conditioned Data Attribution (HCDA)** conditions attribution directly on each task's terminal-head parameters — a hand-specified but exact split. For YOLOv8 these are the `cv2`/`cv3` modules; for RT-DETR, the `bbox_head`/`score_head` branches; for Faster R-CNN, the ROI box-regression and classification predictors.",
          "**Learned Trajectory Attribution (LTTA)** instead performs label-free sparse dictionary learning over the shared-backbone gradients, upstream of the heads, and gives each learned atom a task preference from real per-head gradients — recovering task structure a hand-specified split cannot reach.",
        ],
      },
      {
        type: "p",
        text: "GradCos scores a training instance $z_i$ against a query $q$ by the cosine similarity of their joint gradients $g_x = \\nabla_{\\theta_{\\mathrm{all}}}\\mathcal{L}(x)$:",
      },
      { type: "eq", tex: "S_{\\mathrm{mono}}(z_i,q) = \\frac{\\langle g_q, g_i\\rangle}{\\|g_q\\|\\|g_i\\|}." },
      {
        type: "p",
        text: "**Proposition 1 (Task dominance).** Under orthogonal task gradients with norm ratio $r = \\|g^{\\mathrm{cls}}\\|/\\|g^{\\mathrm{box}}\\|$, the classification term's contribution to $S_{\\mathrm{mono}}$ grows as $r^2/(r^2+1)$ — large imbalance drives the joint score toward the dominant task regardless of the other task's alignment.",
      },
      {
        type: "p",
        text: "**Proposition 2 (Decomposition).** Bilinearity of the inner product gives $S_{\\mathrm{mono}} = \\alpha S^{\\mathrm{decomp}}_{\\mathrm{cls}} + \\beta S^{\\mathrm{decomp}}_{\\mathrm{box}} + \\epsilon_{\\chi}$: the joint score is a weighted sum of two per-task scores plus a residual entanglement term $\\epsilon_\\chi$.",
      },
      { type: "h2", text: "LTTA in three stages" },
      {
        type: "p",
        text: "LTTA fits an overcomplete sparse autoencoder on gradients tapped at the final shared layer immediately before the task-head split. Each atom $a_j$ is then scored by a task-preference statistic computed from real per-head gradients, $p_j = \\mathrm{mean}_i[\\cos(a_j, g_i^{\\mathrm{cls}}) - \\cos(a_j, g_i^{\\mathrm{box}})]$, and a soft mask reweights the atom's contribution to each task-conditioned score:",
      },
      {
        type: "eq",
        tex: "m^{\\mathrm{cls}}_j = \\tfrac{1+p_j}{2}, \\qquad m^{\\mathrm{box}}_j = \\tfrac{1-p_j}{2}.",
      },
      {
        type: "p",
        text: "An atom with $p_j$ near $+1$ contributes almost fully to the classification cosine and negligibly to the localization one, and symmetrically for $p_j$ near $-1$. The task-conditioned score is then the cosine similarity of the mask-reweighted sparse codes $z = \\mathrm{enc}(g)$: $S^{\\mathrm{LTTA}}_{\\mathrm{cls}} = \\cos(m^{\\mathrm{cls}} \\odot z_q,\\, m^{\\mathrm{cls}} \\odot z_i)$, and symmetrically for $S^{\\mathrm{LTTA}}_{\\mathrm{box}}$.",
      },
      {
        type: "figure",
        src: attribPipelineFig,
        alt: "LTTA schematic: shared-backbone gradients are encoded into a sparse dictionary, atoms receive a task-preference score, and a soft mask produces separate classification and box attribution scores",
        caption:
          "Shared-backbone gradients are encoded into a sparse dictionary, atoms receive a post-hoc task-preference score $p_j$, and a soft mask reweights the sparse code for each task before a masked cosine similarity is computed.",
      },
      { type: "h2", text: "Does the joint score actually collapse?" },
      {
        type: "p",
        text: "Before testing whether disentanglement helps, the paper checks the premise: cosine similarity between the raw classification and localization gradients at each shared YOLOv8m backbone layer, over 50 COCO validation queries.",
      },
      {
        type: "table",
        headers: ["Layer", "Stage", "Mean CosSim (μ ± σ)"],
        rows: [
          ["0 (Conv)", "Backbone", "−0.003 ± 0.377"],
          ["9 (SPPF)", "Backbone", "−0.035 ± 0.205"],
          ["12 (C2f)", "Neck", "−0.049 ± 0.224"],
          ["21 (C2f)", "Neck", "−0.001 ± 0.080"],
        ],
      },
      {
        type: "callout",
        text: "Alignment is near zero at every measured layer, and the collapse is amplified by magnitude imbalance: at the final shared layer the classification-gradient norm (14.82 ± 1.34) is roughly 9.1× the localization-gradient norm (1.63 ± 0.21), matching Proposition 1's dominance regime.",
      },
      { type: "h2", text: "Targeted degradation on COCO" },
      {
        type: "p",
        text: "Removing the training instances an attribution method ranks most influential and retraining from scratch should hurt the targeted task most if the score actually isolates it. $\\Delta_{\\mathrm{cls}}$ is the drop in mean classification confidence, $\\Delta_{\\mathrm{IoU}}$ the drop in mean localization IoU, both over 200 held-out COCO validation anchors.",
      },
      {
        type: "table",
        headers: ["Method", "Avg ΔCls", "Avg ΔIoU", "LOO ΔIoU", "LOO ΔConf"],
        rows: [
          ["GradCos (joint)", "+0.0600", "+0.0725", "−0.0046", "−0.0012"],
          ["GradCos+HCDA-Cls / -Box", "+0.2250", "+0.1950", "0.0011", "**0.0261**"],
          ["TRAK+HCDA-Cls / -Box", "+0.1925", "+0.1600", "0.0020", "0.0172"],
          ["LIF+HCDA-Cls / -Box", "+0.1650", "+0.1400", "—", "—"],
          ["**LTTA-Cls / LTTA-Box**", "**+0.2775**", "**+0.2375**", "**0.0096**", "0.0111"],
        ],
      },
      {
        type: "callout",
        text: "Fractional pruning averaged over {1,2,5,10}% on YOLOv8/COCO, plus single-image leave-one-out deltas over 1,517 completed retraining runs. LTTA achieves the largest average targeted degradation on both task axes.",
      },
      { type: "h2", text: "PASCAL VOC: on-target vs. off-target damage" },
      {
        type: "p",
        text: "With the bottom-ranked 10% (821 images) removed per strategy and the detector retrained from scratch, joint-score methods damage both tasks at similar, moderate levels — every task-conditioned method produces a clearer on-target/off-target split.",
      },
      {
        type: "table",
        headers: ["Method", "ΔIoU (localization)", "ΔConf (class)"],
        rows: [
          ["GradCos (joint score)", "0.13", "0.11"],
          ["TracIn (joint score)", "0.12", "0.13"],
          ["GradCos+HCDA-Box", "**0.35**", "0.06"],
          ["TRAK+HCDA-Box", "**0.28**", "0.07"],
          ["LIF+HCDA-Box", "**0.25**", "0.08"],
          ["LTTA-Spatial", "**0.42**", "0.05"],
          ["GradCos+HCDA-Cls", "0.06", "**0.41**"],
          ["TRAK+HCDA-Cls", "0.08", "**0.36**"],
          ["LIF+HCDA-Cls", "0.09", "**0.30**"],
          ["LTTA-Cls", "0.04", "**0.51**"],
        ],
      },
      {
        type: "callout",
        text: "LTTA-Spatial gives the largest observed localization drop (0.42 IoU) with the smallest classification side-effect (0.05); LTTA-Class gives the largest classification drop (0.51) with the smallest spatial side-effect (0.04). A permutation test over 10,000 task-label shuffles rejects exchangeable task assignments (p < 0.001).",
      },
      {
        type: "figrow",
        images: [
          { src: attribSweepCls, alt: "PASCAL VOC fractional pruning sweep: drop in semantic classification confidence versus fraction of training dataset removed, across ten attribution methods" },
          { src: attribSweepIou, alt: "PASCAL VOC fractional pruning sweep: drop in spatial verification IoU versus fraction of training dataset removed, across ten attribution methods" },
        ],
        caption:
          "PASCAL VOC fractional pruning sweeps. LTTA-Cls (left) and LTTA-Box (right) separate furthest from the joint-score baselines (TracIn, GradCos) as more of the ranked training set is removed.",
      },
      { type: "h2", text: "Architecture dependence" },
      {
        type: "p",
        text: "RT-DETR and Faster R-CNN tell a different story than YOLOv8m: head-conditioning stays useful, but LTTA's learned split offers no advantage over conditioning on the raw head gradients directly, and named parameter partitions stop tracking functional task partitions. On RT-DETR, the single largest spatial degradation in the pruning sweep comes from TracIn-Cls — a *classification*-conditioned trajectory. On Faster R-CNN, the closest-to-zero classification result comes from GradCos+HCDA-Box — a *box*-conditioned trajectory. In both cases, the subspace named for one task carries more usable signal for the *other* task than the subspace named for it.",
      },
      { type: "h2", text: "Anecdotal evaluation: does the score predict correctness?" },
      {
        type: "p",
        text: "On two groups of COCO `person`-class validation queries from YOLOv8m — one where the model's classification was correct, one where it was not — the average attribution score over each query's own top-100 candidates separates the groups in the expected direction under both joint GradCos and LTTA-Cls, with LTTA-Cls's standardized effect roughly 1.3× larger. The underlying wrong population is small (42 unique images), so this is reported as anecdotal rather than conclusive.",
      },
      {
        type: "figure",
        src: attribRightWrongTsne,
        alt: "t-SNE embedding of a Right and a Wrong person-class query with its own top-100 candidates, under GradCos and LTTA-Semantic",
        caption:
          "t-SNE illustration of one Right and one Wrong query embedded with its own top-100 candidates, under GradCos (left) and LTTA-Cls (right). d is the mean embedded distance from the query (black square) to its candidates, within that panel's own t-SNE optimization only — not comparable across panels.",
      },
      { type: "h2", text: "What this establishes, and what it does not" },
      {
        type: "list",
        items: [
          "**Joint scores can obscure task-specific attribution**, both analytically (Propositions 1–2) and empirically (near-zero shared-layer alignment).",
          "**Effectiveness depends on routing topology, not just on being task-conditioned.** Dense-head CNNs (YOLO) let LTTA separate task evidence in the shared representation; attention-mediated (RT-DETR) and sequential (Faster R-CNN) routing let each head's parameters absorb support for the other head's task, favoring explicit HCDA instead.",
          "**Named parameter groups are not always functional task subspaces.** RT-DETR and Faster R-CNN both show cross-task inversions.",
          "**HCDA and LTTA are complementary, not interchangeable** — the paper does not claim either is universally superior, or that latent task structure is fully recovered in every architecture, or that the correctness diagnostic generalizes beyond the one class and architecture it was measured on.",
        ],
      },
      { type: "h2", text: "Limitations" },
      {
        type: "list",
        items: [
          "LTTA's single-site dictionary (tapped at one fixed backbone layer) does not capture query-mediated or proposal-gated routing downstream of that layer, where it falls behind head conditioning.",
          "The correctness diagnostic uses one COCO class and one detector; generalization across classes and architectures is untested.",
          "Patching/pruning-based evaluation can add distribution shift that controls may not fully remove.",
        ],
      },
    ],
    publication:
      "Anish Sathyanarayanan, Louis Bonneau de Beaufort, Jose Oramas, Luis Galárraga. *One Score Is Not Enough: Task Entanglement in Multi-Task Data Attribution.* Under review at the [3rd Workshop on Attributing Model Behavior at Scale](https://attrib-workshop.cc/), NeurIPS 2026.",
    bibtex: `@misc{sathyanarayanan2026onescore,
      title={One Score Is Not Enough: Task Entanglement in Multi-Task Data Attribution},
      author={Sathyanarayanan, Anish and Bonneau de Beaufort, Louis and Oramas, Jose and Gal\\'{a}rraga, Luis},
      year={2026},
      note={Under review at the 3rd Workshop on Attributing Model Behavior at Scale (ATTRIB), NeurIPS 2026},
}`,
    contributors: [
      { name: "Anish Sathyanarayanan", sup: 1 },
      {
        name: "Louis Bonneau de Beaufort",
        href: "https://scholar.google.com/citations?hl=en&user=pJSwVEoAAAAJ",
        sup: 2,
      },
      {
        name: "Jose Oramas",
        href: "https://scholar.google.com/citations?user=FurBYlUAAAAJ&hl=en",
        sup: 3,
      },
      { name: "Luis Galárraga", href: "https://luisgalarraga.de", sup: 4 },
    ],
    contributorsNote:
      "¹ Birla Institute of Technology and Science, Pilani · ² IRISA, Université Bretagne Sud · ³ Interuniversity Microelectronics Centre (imec) · ⁴ Inria",
  },

  medulla: {
    title: "Medulla: Cluster- and Application-level I/O Performance Diagnosis with LLMs",
    authors: "Anish Sathyanarayanan, Vivek Rishi Panchagnula, Arnab K Paul",
    accepted: true,
    award: "Best Poster Award",
    venue:
      "Poster @ [PASC 2026](https://pasc-conference.org/editions/pasc26/) ACM Student Research Competition · ISC 2026 (submitted)",
    summary:
      "An LLM-based agent that turns raw Darshan I/O logs into checkable diagnosis — interactively for cluster administrators, or automated from a human-written report outline — and beats two state-of-the-art diagnosis tools on the TraceBench benchmark.",
    links: [
      { label: "conference", href: "https://pasc-conference.org/editions/pasc26/" },
      {
        label: "poster",
        href: "https://drive.google.com/file/d/1DcJ2m4W7R9ZSwwcVEcL7hU5wtjSE-_0K/view?usp=sharing",
      },
    ],
    body: [
      {
        type: "p",
        text: "Efficient parallel I/O on HPC systems is much harder for domain scientists to reason about than efficient compute, yet the gap between storage and compute speed keeps widening. Existing diagnosis tools analyze one Darshan log at a time, lack interpretability, and can't describe patterns across runs of the same executable or the same user. Medulla is an LLM-based tool with two forms: an interactive CLI for I/O experts, and an automated Report mode that turns a human-written outline into a full diagnosis report with plots and citations back to the underlying queries.",
      },
      { type: "h2", text: "Background: what a Darshan log actually contains" },
      {
        type: "p",
        text: "Darshan is a lightweight I/O profiler loaded automatically at many HPC clusters. Its monitoring is modular — POSIX, MPI-IO, STDIO and HDF5 layers each get their own records, plus a newer heatmap module recording a compressed global time-series of data transfer per rank.",
      },
      {
        type: "figure",
        src: medullaDarshanModules,
        alt: "Diagram of Darshan instrumenting the application, HDF5, MPI-IO, POSIX I/O and OS/filesystem layers, then reducing and writing header, job, name, POSIX, MPI-IO, HDF5 and Lustre records to a log file",
        caption: "Darshan and its optional instrumentation modules.",
      },
      { type: "h2", text: "Design" },
      {
        type: "p",
        text: "Darshan logs are parsed in parallel with PyDarshan and normalized into a Postgres schema — one table per interface, with a foreign key to a header table per job. Materialized views precompute the expensive aggregates (total bytes read/written, time in read/write/metadata, per-rank totals) that would otherwise mean scanning every POSIX record for a simple sum. A central database agent gets the schema, runs SQL queries with a timeout and helpful error messages, and generates plots by writing sandboxed Python against the database connection.",
      },
      {
        type: "figure",
        src: medullaArchitecture,
        alt: "Design overview of Medulla",
        caption:
          "Interactive mode (bottom path) lets an expert converse directly with the database agent. Automated mode (top path) parses a markdown observation outline into a tree, fills it in with observations and flags from the same agent, and hands the completed tree to a report-generation agent.",
      },
      {
        type: "p",
        text: "For automated mode, feeding one large plan into a single prompt gave poor results, so the report outline is instead a *tree*: a title, an example of the desired analysis (a blockquote), optional extra directions, and a YAML block for flags and graph specs. Each node computes something small. Communicating by example — what is sometimes called few-shot prompting — beat giving the model an explicit list of steps to follow.",
      },
      {
        type: "p",
        text: "To stop the model hallucinating filenames or statistics, every claim is returned as a JSON **observation**: a query-output-conclusion triplet. Medulla re-runs the query itself and cross-checks the result against what the model claimed; on a mismatch, it feeds back the correct output and asks the model to revise its conclusion. These triplets are cited directly in the final report so an I/O expert can check any claim without trusting the model's reasoning.",
      },
      { type: "h2", text: "Interactive analysis on ALCF Polaris" },
      {
        type: "p",
        text: "On production Darshan logs from ALCF's Polaris cluster (520 nodes, two intensive Lustre filesystems at 650 GiB/s peak), a single casual instruction — *\"graph i/o volume per day using the materialized view, split by interface and direction\"* — produces a full month's I/O timeline.",
      },
      {
        type: "figure",
        src: medullaIoVolumePerDay,
        alt: "Bar chart of total I/O volume per day for November 2025, broken down by POSIX/MPIIO/STDIO read and write, showing a huge spike of read traffic on Nov 27–28",
        caption:
          "I/O volume per day, November 2025, on ALCF Polaris. The spike on the 27th–28th is almost entirely read traffic, and one user accounted for 59.6% of all I/O transferred that month (301.46 TB) — Medulla surfaces this as a validated observation, not just a chart.",
      },
      {
        type: "p",
        text: "Following that user's largest job further, plotting file size against read volume per file makes it obvious that every one of 4,096 ranks opened and read the same file independently with no coordination — so only about 0.02% of the read traffic was genuine and the rest was redundant re-reads.",
      },
      {
        type: "figure",
        src: medullaRedundantReads,
        alt: "Bar chart of I/O volume per job for the top user, split into genuine and certainly-redundant read traffic, showing redundant reads dominate the largest jobs",
        caption:
          "Redundant-read volume across this user's jobs — a recurring pattern a threshold-based tool like Drishti can't see, since it only reports a binary flag per log.",
      },
      {
        type: "p",
        text: "A cluster-level pass shows the opposite kind of mistake: `/home` on ALCF is technically a Lustre filesystem but isn't meant for heavy I/O, yet it carries more traffic (301.59 TiB) than the two flagship high-performance filesystems combined — because the top user never switched off it.",
      },
      { type: "h2", text: "Bounding time actually spent in I/O" },
      {
        type: "p",
        text: "Darshan's aggregated records make *average* time-per-rank in I/O easy to compute, but that's only a lower bound — a fully serialized job where one rank does all the I/O work will look cheap on average while actually bottlenecked. Medulla instead derives an upper bound from total I/O time summed across ranks divided by wall-clock runtime:",
      },
      { type: "eq", tex: "\\frac{T_{io}}{nt} < I < \\frac{T_{io}}{t}" },
      {
        type: "p",
        text: "where $T_{io}$ is I/O time summed across all ranks, $t$ is runtime, $n$ is the number of ranks, and $I$ is the fraction of runtime spent in I/O.",
      },
      {
        type: "figure",
        src: medullaIoTimeCdf,
        alt: "CDF of the upper bound of percentage of runtime spent in I/O across jobs, showing about 60% of jobs cannot improve runtime by more than 1% through I/O optimization, 75% by more than 5%, and 80% by more than 10%",
        caption:
          "For ~60% of Polaris jobs, even complete serialization means I/O optimization can improve runtime by at most 1%; ~80% of jobs are capped at a 10% improvement — a fast way to triage which jobs are worth an I/O expert's time.",
      },
      { type: "h2", text: "Benchmarking against Drishti and IOAgent" },
      {
        type: "p",
        text: "On TraceBench (35 expert-labeled Darshan traces spanning synthetic IO500 benchmarks, hand-written single-issue traces, and real production application logs), Medulla-Report is compared against Drishti (threshold-based) and IOAgent (also LLM-based, RAG-heavy), all judged against the same 11 expert-defined issue labels.",
      },
      {
        type: "figure",
        src: medullaFinalResults,
        alt: "Grouped bar charts of Accuracy, Precision, Recall and F1-score for Drishti, IOAgent and Medulla across IO500, Single Bench, Real App and Total categories, with Medulla leading on Accuracy, Precision and F1",
        caption:
          "Medulla leads on accuracy, precision and F1 in every category. IOAgent wins on recall in two of three categories and the total — at the cost of far more false positives (130 vs. Medulla's 54 on the full 337-instance benchmark).",
      },
      {
        type: "callout",
        text: "Medulla: 149 true positives vs. 54 false positives (precision ≈0.73). IOAgent: 154 true positives vs. 130 false positives (precision ≈0.53). Higher recall bought with much lower precision is exactly the failure mode Medulla's validated-observation design is meant to avoid.",
      },
      { type: "h2", text: "Limitations" },
      {
        type: "list",
        items: [
          "LLM-generated visualizations are flexible but less dependable than hardcoded plotting; a hybrid of automated and hardcoded graphing functions is a natural next step.",
          "Storing every raw log at scale remains an open problem shared with other Darshan-analysis tools.",
          "The report outline is written by an I/O expert, not a domain scientist, so extending it to application-specific behavior (e.g. recognizing LAMMPS logs) is future work rather than something Medulla infers on its own.",
        ],
      },
    ],
    publication:
      "Anish Sathyanarayanan, Vivek Rishi Panchagnula, Arnab K Paul. *Medulla: Cluster- and Application-level I/O Performance Diagnosis with LLMs.* PASC 2026 ACM Student Research Competition (Poster) — Best Poster Award; full paper submitted to ISC 2026.",
    bibtex: `@inproceedings{sathyanarayanan2026medulla,
    title={Medulla: Cluster- and Application-level I/O Performance Diagnosis with LLMs},
    author={Sathyanarayanan, Anish and Panchagnula, Vivek Rishi and Paul, Arnab K},
    booktitle={PASC 2026 ACM Student Research Competition},
    year={2026},
    note={Best Poster Award; full paper submitted to ISC 2026}
}`,
    contributors:
      "Anish Sathyanarayanan, Vivek Rishi Panchagnula and Arnab K Paul, DaSH Lab, BITS Pilani Goa, in collaboration with Oak Ridge National Laboratory.",
  },

  "perplexity-cost-quantisation": {
    title: "Perplexity Ranks Activation Quantisers but Understates What They Remove",
    authors: [
      { name: "Anish Sathyanarayanan", sup: 1 },
      { name: "Min Xu", href: "https://xulabs.github.io/", sup: 2 },
    ],
    affiliations:
      "¹ Birla Institute of Technology and Science, Goa · ² Carnegie Mellon University",
    accepted: true,
    venue: "GSAI @ NeurIPS'26 · Under review @ [TMLR](https://jmlr.org/tmlr/)",
    summary:
      "Perplexity gets the order of 4-bit activation quantisers right but the size of their damage wrong: what they remove first is long-tail knowledge and in-context retrieval. The input's crest factor shows when the ranking can be trusted, and a full-width Hadamard closes a gap that block rotation leaves in 10 of 42 popular open models.",
    teaser: {
      src: quantisationPerplexityVsTriviaQA,
      alt: "Scatter of change in closed-book TriviaQA accuracy against change in WikiText-2 cross-entropy for every A4/A6 setting on four models. On Llama-3.2-3B, matched Gaussian noise has the same perplexity as the real A4 error but 3.1 times the TriviaQA loss; on Qwen3-1.7B an unrotated A6 model is 0.05 nats from a rotated A4 model but 0.11 lower on TriviaQA. Inset: the best A4 setting loses 48% of known questions no other model knows, against 10% of those all three others know.",
    },
    links: [
      { label: "arXiv", href: "https://arxiv.org/abs/2609.23125" },
      { label: "paper", href: "https://arxiv.org/pdf/2609.23125" },
      { label: "TMLR", href: "https://jmlr.org/tmlr/" },
    ],
    body: [
      {
        type: "p",
        text: "Four-bit activation quantisation of language models is usually tuned and compared by perplexity, today mostly after an orthogonal rotation (QuaRot, SpinQuant, FlatQuant) that spreads out activation outliers. This paper asks what perplexity gets right about these quantisers, and what it gets wrong.",
      },
      {
        type: "quote",
        text: "Perplexity gets the order right and the size wrong.",
      },
      {
        type: "list",
        items: [
          "**Order right, size wrong.** Across four models, perplexity ranks 33 of 34 pairs of settings correctly by closed-book QA loss, better than a random-token retrieval probe (27 of 34). But a 6–16% rise in perplexity comes with a 10–23% drop in QA accuracy, and the lost facts are mostly rare ones.",
          "**The ranking holds only while the error acts like noise.** Without rotation, the rounding deadzone deletes part of the signal, and that hurts in-context retrieval far more than noise of the same size would. The crest factor of the quantiser's input (its peak-to-average ratio) separates the two regimes.",
          "**Block rotation leaves a gap, and there is a cheap fix.** Rotating in blocks, the usual workaround when a width has no ready-made Hadamard matrix, can leave outliers behind. 10 of 42 popular open models have such a width. A full-width Hadamard exists for every one, costs about the same, and on Qwen3-4B halves the closed-book TriviaQA loss (0.112 to 0.060, over three rotation seeds).",
        ],
      },
      { type: "h2", text: "Setup" },
      {
        type: "figure",
        src: quantisationSetupRegimes,
        alt: "Schematic: text goes through a frozen LLM in which every linear input is optionally rotated by a Hadamard matrix H, then quantised by Q. Right: three regimes by crest factor — no rotation (crest 7–47, error deletes signal), block rotation (crest about 7, outliers survive), full rotation (crest 3.5–3.9, error acts like noise).",
        caption:
          "Part I quantises the residual stream at one block of 12 models; Part II quantises every linear-layer input of 5 models end to end, with or without a random Hadamard rotation. How spiky the input is — its crest factor — decides which regime the error falls in.",
      },
      {
        type: "p",
        text: "The default quantiser is per-token symmetric round-to-nearest with clipping ratio $\\alpha$, so a single outlier sets the step size for every other coordinate in the token:",
      },
      {
        type: "eq",
        tex: "Q(h)_j = s \\cdot \\mathrm{clip}\\!\\left(\\mathrm{round}(h_j / s),\\, -q_{\\max},\\, q_{\\max}\\right), \\qquad s = \\frac{\\alpha \\max_j |h_j|}{q_{\\max}}, \\quad q_{\\max} = 2^{b-1} - 1",
      },
      {
        type: "p",
        text: "If the error $\\varepsilon = Q(h) - h$ behaved like ordinary noise, a second-order expansion says its cost depends only on its size per coordinate, $\\Delta\\mathcal{L} \\approx \\sum_j F_j \\varepsilon_j^2$. Two controls test that: **matched Gaussian noise** with the same per-coordinate power, and **sign-randomised error** that keeps every $|\\varepsilon_j|$ and flips signs at random. The error is also split exactly into a deadzone part (values below half a step, rounded to zero), a grid part, and a clip part. Damage is measured both as perplexity and on natural tasks — closed-book TriviaQA and NQ-Open, CoQA, DROP, six LongBench QA tasks, lm-eval suites and RULER — plus random-token induction and retrieval probes.",
      },
      { type: "h2", text: "Perplexity ranks quantisers but understates what they remove" },
      {
        type: "p",
        text: "Every quantised setting loses closed-book QA on every model, including the best-tuned ones. At the clipping ratio perplexity picks, perplexity rises by 6–16% while TriviaQA falls by 10–17% and NQ-Open by 11–22% (relative). Within a model, though, the order is right: the setting with the larger perplexity increase also loses more closed-book QA in 33 of 34 pairs.",
      },
      {
        type: "table",
        headers: ["Model", "Setting", "Perplexity", "TriviaQA", "NQ-Open", "LongBench"],
        rows: [
          ["Llama-3.2-3B", "full precision", "7.81", "0.562", "0.215", "0.288"],
          ["", "tuned (α = 0.70)", "8.36", "−0.059", "−0.033", "−0.022"],
          ["", "matched Gaussian (α = 1)", "8.94", "−0.361", "−0.105", "–"],
          ["Qwen3-1.7B", "full precision", "9.39", "0.355", "0.144", "0.297"],
          ["", "tuned (α = 0.70)", "10.86", "−0.059", "−0.031", "−0.033"],
          ["", "A6, no rotation", "14.98", "−0.230", "−0.090", "−0.115"],
          ["Qwen3-4B", "full precision", "7.90", "0.473", "0.224", "0.343"],
          ["", "tuned, block rotation (α = 0.60)", "10.29", "−0.124", "−0.083", "−0.057"],
          ["", "**full-width Hadamard (α = 0.70)**", "**8.67**", "**−0.062**", "**−0.051**", "−0.050"],
        ],
      },
      {
        type: "callout",
        text: "Selected rows of Table 1. Full-precision rows give the score; other rows the paired difference from full precision (rotation seed 0). On Llama-3.2-3B, matched Gaussian noise sits 0.1 perplexity from the real α = 1 error (8.84) yet loses three times as much TriviaQA.",
      },
      {
        type: "figure",
        src: quantisationQuestionsLost,
        alt: "Three panels. (a) Share of full-precision-correct questions lost by each model's best A4 setting, falling from about 0.4–0.5 when no other model answers the question to under 0.1 when all three do. (b) The same for several Llama-3.2-3B settings, with Gaussian noise highest. (c) Questions lost versus gained: 150/58, 140/50, 164/51, 139/44.",
        caption:
          "Knowledge is removed, not reshuffled. Each model's best A4 setting loses 139–164 of the 2000 questions and gains only 44–58. A fact no other model knows is lost 43–51% of the time; one all three others know, 6–9%. Different quantisers lose largely the same questions — and noise of the same size hits the same long tail.",
      },
      {
        type: "p",
        text: "This is not just the model's own confidence: within each quartile of the model's own answer probability, the best A4 setting still loses 38–56% of answered questions no other model knows, against 9–12% of those all three know. In a logistic regression with model and dataset fixed effects, each extra model that knows the answer multiplies the odds of losing it by 0.46. Perplexity on running text is dominated by common patterns, which is why it is the measure least sensitive to this damage.",
      },
      { type: "h2", text: "When the order breaks: deleted signal is not noise" },
      {
        type: "p",
        text: "In a controlled study that quantises the residual stream at one block of 12 models (Pythia 70M–12B, GPT-2, Gemma-2 2B/9B, Qwen3 1.7B/8B), matched noise and sign-randomised error both leave far more of the model's in-context abilities intact than the real error does.",
      },
      {
        type: "table",
        headers: ["Perturbation", "Induction", "At distance", "Retrieval"],
        rows: [
          ["Quantised, 4 bits", "0.681", "0.662", "0.272"],
          ["Quantised, 3 bits", "0.001", "0.001", "0.000"],
          ["Gaussian noise, matched, 3 bits", "0.681", "0.698", "0.219"],
          ["Signs randomised, 3 bits", "0.695", "0.677", "0.188"],
          ["Rotated basis, 3 bits", "**0.980**", "**0.981**", "**0.694**"],
        ],
      },
      {
        type: "callout",
        text: "Part I: fraction of intact accuracy retained, median over model families at three relative depths. Same-size perturbations of the same activation leave very different abilities intact.",
      },
      {
        type: "p",
        text: "The reason is the quantiser's deadzone: values below half a step round to zero, so part of the signal is deleted in a coordinated way. In the deployed setting, the crest factor of each linear input separates the regimes. Unrotated inputs are very spiky (crest 7.5–47.2, excess kurtosis up to 1138); 93–98% of the down-projection input's values fall in the deadzone, carrying 19–31% of its energy, and the deadzone part alone reproduces all of the real error's retrieval damage at 4 bits. After a full Hadamard rotation every input sits at the Gaussian value (crest 3.5–3.9), the deadzone carries only 0.5% of the energy, and matched noise reproduces most or all of the damage.",
      },
      { type: "h3", text: "Watch the deadzone" },
      {
        type: "p",
        text: "A toy token of width 256 with a few outlier channels, all in one 16-wide block. Switch the rotation, then quantise it per token with round-to-nearest. Bars that fall inside the grey deadzone are rounded to zero (red). The full-width rotation is the only one that spreads the outlier block across every coordinate.",
      },
      { type: "quantiser" },
      {
        type: "figure",
        src: quantisationCrestFactor,
        alt: "(a) Distribution of crest factor over every linear input of five models: full Hadamard tightly at about 4, block rotation around 5–10, no rotation spread from about 7 to over 50. (b) One Qwen3-4B down-projection token in units of the A4 step: no rotation puts 95% of values and 40.1% of energy in the deadzone, block Hadamard 29% and 1.2%, full Hadamard 22% and 0.6%.",
        caption:
          "Rotation makes linear inputs Gaussian, except where it is only block-diagonal. The grey band is the A4 deadzone, |x| < Δ/2.",
      },
      {
        type: "p",
        text: "After a full rotation the error's size matters more than its bias, and perplexity becomes a sound tuning signal. Stochastic rounding, which removes bias but roughly doubles error power, is worse on every model and seed. The clipping ratio perplexity picks matches the retrieval-optimal ratio within the confidence interval on three of four models; leaving α = 1 gives up 0.018–0.082 of retrieval accuracy.",
      },
      { type: "h2", text: "A gap in partial rotation, and a cheap fix" },
      {
        type: "p",
        text: "QuaRot builds Hadamard matrices of width $K \\cdot 2^m$ only for a short list of stored $K$, and its reference code rejects other widths. The obvious workaround — also exposed by llm-compressor's SpinQuant and QuIP rotations — is to rotate in smaller blocks: Qwen3-4B's down-projection input (width 9728) becomes 19 independent blocks of 512. Under that block rotation the input stays heavy-tailed (crest 6.98, against 3.5–3.9 for every fully rotated input), its 4-bit error power is three to four times larger, and quantising this one input alone raises perplexity from 7.35 to 10.3.",
      },
      {
        type: "p",
        text: "Yet a full-width Hadamard of the same Kronecker kind QuaRot already uses exists for this width. Since $9728 = 76 \\cdot 128$, Paley's second construction gives $H_{76}$ (prime $q = 37$), and:",
      },
      {
        type: "eq",
        tex: "H_{9728} = H_{76} \\otimes H_{128}, \\qquad x \\mapsto H_{76}^{\\top} X H_{128}, \\quad X \\in \\mathbb{R}^{76 \\times 128}",
      },
      {
        type: "figure",
        src: quantisationFullWidthFix,
        alt: "(a) Block rotation keeps an outlier's peak inside its 512-wide block; the full-width rotation, two small matmuls on a 76×128 view, spreads it over all 9728 values. (b) Crest factor per layer: block 4.5–10.6 with 2.57% of energy in the deadzone, full width 3.4–4.0 with 0.55%. (c) TriviaQA loss 0.124 versus 0.062; in-context recall 0.729 versus 0.816 (full precision 0.831); rotation time per matmul 0.23 versus 0.22 at 2048 tokens and 0.68 versus 1.05 at one token.",
        caption:
          "The full-width fix on Qwen3-4B's down-projection input. It applies as two small matmuls, costs about the same as the block rotation from 256 tokens up, halves the TriviaQA loss, and brings in-context recall to within 0.02 of full precision.",
      },
      {
        type: "p",
        text: "Over three rotation seeds, the full-width rotation lowers Qwen3-4B's closed-book TriviaQA loss from 0.112 to 0.060 (a difference of 0.052 [0.036, 0.068], resolved on each seed) and NQ-Open from 0.072 to 0.056. A learned SpinQuant-style rotation of the other inputs does not make it unnecessary.",
      },
      {
        type: "p",
        text: "**The width gap is common.** In the public configurations of 42 popular open models, 10 have at least one linear-input width QuaRot cannot rotate in one piece — almost always the MLP down-projection — including Qwen2.5-7B/72B, Qwen3-14B/32B, Gemma-3-27B, Falcon3-7B, Granite-3.1-8B and DeepSeek-V2-Lite. Every one has a full-width Hadamard of the same kind. Whether it matters is readable from the block-rotated input's crest factor before running any benchmark: on Qwen2.5-7B (crest 4.76) the fix lowers TriviaQA loss from 0.038 to 0.018, while on Qwen2.5-0.5B, whose block-rotated input is already near Gaussian (crest 4.1), it changes little.",
      },
      {
        type: "table",
        headers: ["Model", "Width", "Full-width Hadamard", "Crest, block / full", "Deadzone energy %, block / full"],
        rows: [
          ["Qwen3-4B-Base", "9728", "H₇₆ ⊗ H₁₂₈", "**6.06** / 3.85", "**2.57** / 0.55"],
          ["Qwen2.5-7B", "18944", "H₁₄₈ ⊗ H₁₂₈", "4.76 / 4.01", "1.22 / 0.62"],
          ["Qwen3-32B", "25600", "H₂₀₀ ⊗ H₁₂₈", "4.48 / 4.08", "0.94 / 0.65"],
          ["Qwen3-14B-Base", "17408", "H₆₈ ⊗ H₂₅₆", "4.37 / 3.96", "0.90 / 0.60"],
          ["Falcon3-7B-Base", "23040", "H₁₈₀ ⊗ H₁₂₈", "4.21 / 4.08", "0.73 / 0.65"],
          ["Qwen2.5-0.5B", "4864", "H₇₆ ⊗ H₆₄", "4.13 / 3.75", "0.74 / 0.51"],
          ["granite-3.1-8b-base", "12800", "H₂₀₀ ⊗ H₆₄", "4.07 / 3.99", "0.66 / 0.61"],
        ],
      },
      {
        type: "callout",
        text: "MLP down-projection inputs that fall back to block rotation (2048 WikiText-2 tokens, mean over layers). Qwen3-4B is the furthest from the full-rotation regime of the seven measured.",
      },
      { type: "h2", text: "Other checks" },
      {
        type: "list",
        items: [
          "**Standard benchmarks.** With the perplexity-picked ratio, Llama-3.2-3B and Gemma-2-2B keep in-context recall within 0.02 of full precision. At equal perplexity, dropping rotation costs recall on Qwen3-1.7B and Gemma-2-2B while their commonsense averages barely move.",
          "**Random-token probes miss the fix.** The full-width rotation is level with the block rotation on random-token retrieval, but a probe with common words in a natural “key: value,” format picks up its gain (+0.096) — the difference is token type and format, not distance or number of pairs.",
          "**4-bit weights.** Adding GPTQ INT4 weights in the rotated basis (W4A4) leaves every conclusion in place, and adds retrieval and closed-book damage that perplexity barely shows.",
          "**A learned rotation trades the two measures.** A SpinQuant-style rotation trained on next-token loss lowers perplexity but also lowers retrieval — the paper's mismatch, produced by the optimiser itself.",
          "**What didn't work.** Steering the retrieval heads, keeping them at eight bits, correcting the error's gain, protecting loss-sensitive directions, and an attention-margin model all failed success criteria fixed in advance.",
        ],
      },
      { type: "h2", text: "Practical advice" },
      {
        type: "list",
        items: [
          "After rotation, check the crest factor of every quantised input. If it is well above the Gaussian value for its width (about 4), the input is not fully rotated.",
          "If a library cannot rotate a width in one piece, look for a Kronecker-product Hadamard ($H_m \\otimes H_{2^k}$, with $H_m$ from a Paley construction) before falling back to blocks.",
          "Don't use stochastic rounding for activations, and tune the clipping ratio rather than leaving α = 1 — after a full rotation, perplexity is a sound way to choose it.",
          "Report a closed-book QA score next to perplexity: its relative change is at least as large as perplexity's and up to twice as large.",
          "Don't compare rotations with random-token retrieval probes alone.",
        ],
      },
      { type: "h2", text: "Limitations" },
      {
        type: "list",
        items: [
          "Part II covers five models up to 8B, with natural-task evaluation on four of them (up to 4B); the full-width fix is tested downstream on Qwen3-4B, Qwen2.5-7B and Qwen2.5-0.5B only.",
          "The crest factor is a warning sign, not a validated predictor: a Gaussian-like crest factor did not rule out a retrieval gap on Llama-3.2-3B or Gemma-2-2B, and it does not predict which models show the benchmark gap.",
          "Activations use per-token RTN with no integer kernels, and all latency figures use plain PyTorch matmuls rather than fused kernels.",
        ],
      },
    ],
    publication:
      "Anish Sathyanarayanan, Min Xu. *Perplexity Ranks Activation Quantisers but Understates What They Remove.* [arXiv:2609.23125](https://arxiv.org/abs/2609.23125), 2026. Accepted at the GSAI Workshop at NeurIPS 2026; under review at Transactions on Machine Learning Research (TMLR).",
    bibtex: `@article{sathyanarayanan2026perplexity,
      title={Perplexity Ranks Activation Quantisers but Understates What They Remove},
      author={Sathyanarayanan, Anish and Xu, Min},
      journal={arXiv preprint arXiv:2609.23125},
      year={2026},
      note={Accepted at the GSAI Workshop at NeurIPS 2026; under review at TMLR},
}`,
    contributors: "Anish Sathyanarayanan (BITS Pilani, Goa) and Min Xu (Carnegie Mellon University).",
  },
};
