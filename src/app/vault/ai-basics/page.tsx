import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AI Basics — DevLearnVault',
  description:
    'A comprehensive foundational guide to artificial intelligence: definitions, ML paradigms, neural networks, transformers, LLMs, prompting, alignment, and further reading.',
}

export default function AIBasicsPage() {
  return (
    <>
      <p className="text-xs uppercase tracking-[0.2em] text-white/40">
          Foundations · Est. reading time ~45 min
        </p>
        <h1>AI Basics</h1>
        <p className="text-white/60">
          This is the mental map. Read it once end-to-end for the shape of the
          field, then come back and dive into whichever section becomes
          load-bearing for what you&rsquo;re actually building. Every claim here
          is either a definition, a broadly-agreed convention, or something you
          can verify in the sources at the bottom.
        </p>

        <hr />

        <h2>1. What &ldquo;AI&rdquo; actually means</h2>
        <p>
          <strong>Artificial Intelligence</strong> is the umbrella term for any
          computer system that performs tasks we&rsquo;d normally associate with
          human cognition — perceiving, reasoning, planning, learning,
          understanding language, generating content. The term was coined at
          the <strong>Dartmouth workshop in 1956</strong> by John McCarthy,
          Marvin Minsky, Claude Shannon, and Nathaniel Rochester.
        </p>
        <p>
          The word &ldquo;AI&rdquo; hides three very different things people
          usually mean:
        </p>
        <ul>
          <li>
            <strong>Narrow AI (ANI)</strong> — systems that do one specific
            thing well. Spam filters, chess engines, ChatGPT, self-driving stack
            components. <em>Everything that exists today is narrow AI</em>,
            even the big frontier models.
          </li>
          <li>
            <strong>Artificial General Intelligence (AGI)</strong> — a
            hypothetical system that matches or exceeds humans across
            essentially any cognitive task. Doesn&rsquo;t exist yet; timelines
            are hotly debated.
          </li>
          <li>
            <strong>Artificial Superintelligence (ASI)</strong> — hypothetical
            AI that dramatically surpasses human intellect. Purely
            speculative.
          </li>
        </ul>

        <h3>How AI relates to ML, DL, and data science</h3>
        <p>Think of it as nested Russian dolls:</p>
        <pre><code>{`AI                     ← anything intelligent-looking
└── Machine Learning   ← learns patterns from data
    └── Deep Learning  ← ML using multi-layer neural networks
        └── LLMs, diffusion models, ...`}</code></pre>
        <p>
          <strong>Data Science</strong> overlaps but isn&rsquo;t the same — it
          leans on statistics + business questions and often uses ML as one of
          its tools.
        </p>

        <h3>A very short history</h3>
        <ul>
          <li>
            <strong>1950</strong> — Alan Turing publishes <em>Computing
            Machinery and Intelligence</em>, proposing the imitation game
            (&ldquo;Turing Test&rdquo;).
          </li>
          <li>
            <strong>1956</strong> — Dartmouth workshop; the field is named.
          </li>
          <li>
            <strong>1957&ndash;69</strong> — Rosenblatt&rsquo;s Perceptron;
            Minsky &amp; Papert show its limits, triggering the first &ldquo;AI
            winter&rdquo;.
          </li>
          <li>
            <strong>1980s</strong> — Expert systems (rule-based) boom, then
            bust.
          </li>
          <li>
            <strong>1986</strong> — Backpropagation is popularized (Rumelhart,
            Hinton, Williams).
          </li>
          <li>
            <strong>1997</strong> — Deep Blue beats Kasparov at chess.
          </li>
          <li>
            <strong>2012</strong> — AlexNet crushes ImageNet using GPUs and
            deep CNNs. The modern deep learning era begins.
          </li>
          <li>
            <strong>2017</strong> — Google publishes <em>Attention Is All You
            Need</em>. The Transformer architecture is born.
          </li>
          <li>
            <strong>2018&ndash;2022</strong> — GPT-2, GPT-3, ChatGPT. The LLM
            wave.
          </li>
          <li>
            <strong>2023 onward</strong> — Multimodal models (text + image +
            audio + video), agents, reasoning models (o1-style
            chain-of-thought at inference time).
          </li>
        </ul>

        <hr />

        <h2>2. How machines &ldquo;learn&rdquo;</h2>
        <p>
          A learning algorithm doesn&rsquo;t follow explicit rules a
          programmer wrote. It looks at examples, extracts a statistical
          pattern, and uses that pattern to predict something on new data.
          The programmer&rsquo;s job is choosing the model shape, the loss
          function, and the data.
        </p>

        <h3>The four paradigms</h3>
        <ul>
          <li>
            <strong>Supervised learning</strong> — you have labeled examples
            (input → correct output). The model learns the mapping. Example:
            10 000 emails labeled spam/not-spam.
          </li>
          <li>
            <strong>Unsupervised learning</strong> — no labels; find
            structure. Example: cluster customers by purchase behavior with
            k-means.
          </li>
          <li>
            <strong>Reinforcement learning (RL)</strong> — an agent takes
            actions in an environment and gets rewards. It learns a policy
            that maximizes long-run reward. Example: AlphaGo, robotics,
            RLHF-tuning of ChatGPT.
          </li>
          <li>
            <strong>Self-supervised learning</strong> — the model creates its
            own labels from raw data. This is how LLMs are pre-trained:
            &ldquo;predict the next token&rdquo; is a label the text itself
            provides. Also how modern vision models work (SimCLR, MAE).
          </li>
        </ul>

        <h3>Data vocabulary you will hear constantly</h3>
        <ul>
          <li>
            <strong>Feature</strong> — one input variable. For a house-price
            model: square footage, zip code, year built.
          </li>
          <li>
            <strong>Label / target</strong> — the answer you want the model
            to output.
          </li>
          <li>
            <strong>Sample / example</strong> — one row of your dataset.
          </li>
          <li>
            <strong>Train / validation / test split</strong> — typically ~80
            / 10 / 10. Train fits the model, validation tunes
            hyperparameters, test gives you a final unbiased score. Never
            look at test data during development.
          </li>
          <li>
            <strong>Feature engineering</strong> — hand-crafting inputs.
            Enormous in classical ML, almost gone in deep learning
            (representations are learned).
          </li>
        </ul>

        <h3>Loss functions and optimization</h3>
        <p>
          A <strong>loss function</strong> is a single number saying how
          wrong the model is on a batch of data. Training = adjust the
          model&rsquo;s parameters to make that number smaller.
        </p>
        <ul>
          <li>
            <strong>MSE (mean squared error)</strong> — regression.
          </li>
          <li>
            <strong>Cross-entropy</strong> — classification &amp; language
            modeling.
          </li>
          <li>
            <strong>Contrastive loss</strong> — self-supervised /
            representation learning.
          </li>
        </ul>
        <p>
          The main tool is <strong>gradient descent</strong>: compute the
          derivative of the loss with respect to every parameter, then step
          each parameter a tiny amount in the direction that reduces loss.
          The step size is the <strong>learning rate</strong>.
        </p>
        <p>
          In practice you use <strong>stochastic gradient descent (SGD)</strong>{' '}
          — a random mini-batch per step, not the whole dataset. Modern
          optimizers (<code>Adam</code>, <code>AdamW</code>) add momentum and
          per-parameter learning rate scaling.
        </p>

        <h3>The two failure modes: overfitting and underfitting</h3>
        <ul>
          <li>
            <strong>Underfitting</strong> — model is too simple, misses the
            pattern. Bad on both train and test.
          </li>
          <li>
            <strong>Overfitting</strong> — model memorized the training set,
            can&rsquo;t generalize. Great on train, bad on test.
          </li>
        </ul>
        <p>Cures for overfitting:</p>
        <ul>
          <li>More data (best cure, hardest to get)</li>
          <li>Regularization (L1/L2 weight penalties, dropout)</li>
          <li>Early stopping</li>
          <li>Data augmentation</li>
          <li>Simpler model or fewer parameters</li>
        </ul>
        <p>
          This tradeoff has a name: the{' '}
          <strong>bias&ndash;variance tradeoff</strong>. High bias =
          underfitting; high variance = overfitting.
        </p>

        <hr />

        <h2>3. Neural networks, from the ground up</h2>
        <p>
          Everything modern (LLMs, image generators, protein-folding models)
          is built on neural networks. Once you get the two-page version of
          how they work, the rest is variations on a theme.
        </p>

        <h3>The artificial neuron</h3>
        <p>One neuron does exactly this:</p>
        <pre><code>{`output = activation( w1*x1 + w2*x2 + ... + wn*xn + b )`}</code></pre>
        <p>
          Inputs <code>x</code>, weights <code>w</code>, bias <code>b</code>,
          and a non-linear <strong>activation function</strong>. The
          non-linearity is what lets stacked neurons learn complicated
          things — without it, no matter how many layers you stack, the
          whole network collapses to a single linear function.
        </p>
        <p>Common activations:</p>
        <ul>
          <li>
            <strong>ReLU</strong> — <code>max(0, x)</code>. The workhorse.
            Cheap, effective.
          </li>
          <li>
            <strong>GELU</strong> — smooth ReLU-like. Used in most
            transformer blocks (BERT, GPT).
          </li>
          <li>
            <strong>Sigmoid</strong> — squashes to (0, 1). Used for binary
            outputs. Suffers from vanishing gradients in deep nets.
          </li>
          <li>
            <strong>Softmax</strong> — turns a vector into a probability
            distribution. Used at the output of a classifier.
          </li>
        </ul>

        <h3>Layers and forward pass</h3>
        <p>
          A neural network is neurons arranged in layers. Each layer takes
          the previous layer&rsquo;s outputs, multiplies them by a matrix of
          weights, adds a bias vector, and applies the activation. That&rsquo;s
          the <strong>forward pass</strong>: input goes in one end, a
          prediction comes out the other.
        </p>

        <h3>Backpropagation</h3>
        <p>
          To train, you need to know how to nudge every weight. Backprop is
          just the chain rule from calculus applied efficiently:
        </p>
        <ol>
          <li>Do a forward pass, compute the loss.</li>
          <li>
            Compute the gradient of the loss w.r.t. the last layer&rsquo;s
            weights.
          </li>
          <li>
            Propagate that gradient backward layer by layer, multiplying by
            local derivatives at each step.
          </li>
          <li>Update every weight with gradient descent.</li>
        </ol>
        <p>
          Frameworks (<code>PyTorch</code>, <code>JAX</code>,{' '}
          <code>TensorFlow</code>) do this automatically with{' '}
          <strong>autograd</strong> — you write the forward pass, they figure
          out the backward pass.
        </p>

        <h3>Deep learning &amp; why it took off in 2012</h3>
        <p>
          &ldquo;Deep&rdquo; just means many layers. Three things had to
          arrive at once for deep networks to work in practice:
        </p>
        <ul>
          <li>
            <strong>Lots of data</strong> (ImageNet, then the whole
            internet).
          </li>
          <li>
            <strong>GPU compute</strong> — matrix math is embarrassingly
            parallel; GPUs made training 10&ndash;100× faster.
          </li>
          <li>
            <strong>Better tricks</strong> — ReLU, dropout, batch
            normalization, careful weight initialization.
          </li>
        </ul>

        <hr />

        <h2>4. The three architectures you need to know</h2>

        <h3>CNNs — Convolutional Neural Networks (vision)</h3>
        <p>
          The core idea: instead of connecting every input pixel to every
          neuron, slide small learned filters (kernels) across the image. A
          filter that fires on horizontal edges will fire wherever a
          horizontal edge appears — <strong>translation invariance for
          free</strong>. Stack these into deeper layers and early filters
          learn edges, middle layers learn textures, deep layers learn
          objects.
        </p>
        <p>
          Landmark papers: <strong>LeNet</strong> (1998, Yann LeCun),{' '}
          <strong>AlexNet</strong> (2012), <strong>ResNet</strong> (2015 — the
          residual/skip connection idea that made 1000-layer nets trainable).
        </p>

        <h3>RNNs and LSTMs (sequences)</h3>
        <p>
          Recurrent nets process sequences one step at a time, carrying a
          hidden state forward. In principle they can model arbitrary
          sequence dependencies; in practice vanilla RNNs forget long-range
          context because gradients vanish or explode.
        </p>
        <p>
          <strong>LSTMs</strong> (1997, Hochreiter &amp; Schmidhuber) fix
          this with gating: learned mechanisms that decide what to remember
          and what to forget. They were state of the art for language and
          speech until 2017.
        </p>
        <p>
          <em>You don&rsquo;t need to build an RNN in 2026, but knowing they
          existed is important for reading older papers.</em>
        </p>

        <h3>Transformers (everything)</h3>
        <p>
          The 2017 paper <em>Attention Is All You Need</em> (Vaswani et al.)
          replaced recurrence entirely with an operation called{' '}
          <strong>self-attention</strong>. Every token in a sequence looks at
          every other token and decides how much each one matters for
          computing its next representation.
        </p>
        <p>Why this dominated:</p>
        <ul>
          <li>
            <strong>Parallelizable</strong> across the sequence, unlike RNNs.
            You can train on massive data with massive GPU clusters.
          </li>
          <li>
            <strong>Long-range context</strong> is a single attention step
            away, not many hops.
          </li>
          <li>
            <strong>Scales predictably</strong> — the famous scaling laws
            (Kaplan et al. 2020, Hoffmann et al. 2022 &ldquo;Chinchilla&rdquo;)
            showed loss decreases smoothly as you add parameters, data, and
            compute.
          </li>
        </ul>
        <p>
          Same architecture now powers text (GPT, Claude, Gemini), images
          (ViT), audio (Whisper), video, and protein structure (AlphaFold 2/3
          uses attention heavily).
        </p>

        <h3>Diffusion models (generative images)</h3>
        <p>
          The idea behind Stable Diffusion, DALL·E 3, Midjourney, Sora: train
          a network to reverse noise. Take an image, gradually add Gaussian
          noise until it&rsquo;s pure static, then train a neural net to
          undo one small step of noise. At inference, start from pure noise
          and iteratively denoise, conditioned on a text prompt (via a
          separate text encoder like CLIP).
        </p>

        <hr />

        <h2>5. Large Language Models in depth</h2>
        <p>
          LLMs are what most people mean when they say &ldquo;AI&rdquo; in
          2026, so this section is longer.
        </p>

        <h3>Tokens</h3>
        <p>
          LLMs don&rsquo;t see characters or words. They see{' '}
          <strong>tokens</strong> — subword chunks produced by a{' '}
          <strong>tokenizer</strong>. The word{' '}
          <code>&ldquo;unbelievable&rdquo;</code> might be{' '}
          <code>[&ldquo;un&rdquo;, &ldquo;believable&rdquo;]</code>. Common
          tokenizers: BPE (Byte-Pair Encoding), SentencePiece, tiktoken.
        </p>
        <p>
          Rule of thumb for English: <strong>~4 characters per token</strong>,
          or ~0.75 words. This matters because you pay per token and you
          have a finite <strong>context window</strong>.
        </p>

        <h3>Embeddings</h3>
        <p>
          Each token id is mapped to a high-dimensional vector (the{' '}
          <strong>embedding</strong>). These vectors are learned during
          training. Semantically similar tokens end up close together in the
          embedding space, which is why <code>king - man + woman ≈ queen</code>{' '}
          became a famous demo (word2vec, 2013). Modern LLMs learn much
          richer embeddings than that.
        </p>
        <p>
          Embeddings are also what powers <strong>semantic search</strong>{' '}
          and <strong>RAG</strong> (Retrieval-Augmented Generation) — you
          embed a query, embed your documents, and find the nearest ones by
          cosine similarity.
        </p>

        <h3>The pretraining objective</h3>
        <p>
          For decoder-only models (GPT family, Claude, Llama, Gemini) the
          objective is dead simple: <strong>given the previous tokens,
          predict the next token</strong>. This is self-supervised — the
          &ldquo;label&rdquo; for each position is just the actual next
          token in the corpus. Repeat trillions of times over the internet,
          books, code, math.
        </p>
        <p>
          Emergent property: to predict the next token really well, the
          model has to implicitly learn grammar, facts, reasoning patterns,
          code semantics, etc. Nobody explicitly taught it any of that.
        </p>

        <h3>The training stages of a modern chat model</h3>
        <ol>
          <li>
            <strong>Pretraining</strong> — trillions of tokens, giant
            transformer, next-token prediction. Produces a{' '}
            <em>base model</em> that can autocomplete but doesn&rsquo;t
            follow instructions well.
          </li>
          <li>
            <strong>Supervised fine-tuning (SFT)</strong> — a smaller
            curated dataset of (instruction, ideal response) pairs, written
            by humans. Teaches the model the chat format.
          </li>
          <li>
            <strong>RLHF — Reinforcement Learning from Human Feedback</strong>{' '}
            — humans rank multiple model responses; a reward model is
            trained to predict human preference; the LLM is fine-tuned with
            RL (typically PPO or newer variants) to maximize predicted
            reward. This is the &ldquo;helpful, harmless, honest&rdquo;
            polish.
          </li>
          <li>
            <strong>RLAIF / Constitutional AI</strong> — Anthropic&rsquo;s
            variant where an AI critiques its own outputs against a written
            constitution, reducing the amount of human labeling needed.
          </li>
        </ol>

        <h3>Inference: how a response is generated</h3>
        <p>
          The model outputs a probability distribution over the whole
          vocabulary for the next token. Then you sample one token, append
          it to the prompt, and repeat. Sampling knobs you&rsquo;ll see in
          any API:
        </p>
        <ul>
          <li>
            <strong>temperature</strong> — flattens or sharpens the
            distribution. 0 = deterministic greedy pick, 1 = raw
            distribution, {'>'} 1 = more random.
          </li>
          <li>
            <strong>top-p (nucleus sampling)</strong> — only sample from the
            smallest set of tokens whose cumulative probability ≥ p.
          </li>
          <li>
            <strong>top-k</strong> — only consider the k most likely tokens.
          </li>
          <li>
            <strong>max tokens</strong> — cap on generated length.
          </li>
        </ul>

        <h3>Context window</h3>
        <p>
          The number of tokens the model can attend to at once. Original
          GPT-3: 2 048. GPT-4-turbo: 128k. Claude 3+: 200k. Gemini 1.5 Pro:
          up to 2M. Bigger is not automatically better — models often
          &ldquo;forget&rdquo; the middle of very long contexts (the{' '}
          <em>lost in the middle</em> problem).
        </p>

        <h3>Prompting: the actual user-facing skill</h3>
        <p>Techniques worth knowing:</p>
        <ul>
          <li>
            <strong>Zero-shot</strong> — just ask.
          </li>
          <li>
            <strong>Few-shot / in-context learning</strong> — include 2&ndash;5
            worked examples in the prompt. The model picks up the pattern
            without being retrained.
          </li>
          <li>
            <strong>Chain-of-thought (CoT)</strong> — ask the model to
            &ldquo;think step by step&rdquo;. Big accuracy gains on math and
            reasoning tasks. Modern reasoning models (o1, o3, Claude thinking
            mode) do this internally at inference time.
          </li>
          <li>
            <strong>Role prompting</strong> — &ldquo;You are a senior
            security reviewer…&rdquo;. Sets a persona and framing.
          </li>
          <li>
            <strong>Structured output</strong> — request JSON, or use the
            API&rsquo;s tool/function-calling feature to guarantee a schema.
          </li>
        </ul>

        <h3>Hallucinations</h3>
        <p>
          LLMs are next-token predictors — they optimize for plausible text,
          not truth. When they don&rsquo;t know something, they will
          confidently generate something that <em>sounds</em> right. This is
          the biggest single failure mode in production.
        </p>
        <p>Mitigations:</p>
        <ul>
          <li>
            <strong>RAG</strong> — retrieve real documents and put them in
            the prompt.
          </li>
          <li>
            <strong>Tool use / function calling</strong> — let the model call
            a calculator, database, or search API instead of guessing.
          </li>
          <li>
            <strong>Verification prompts</strong> — ask the model to cite
            sources, then verify the citations exist.
          </li>
          <li>
            <strong>Fine-tuning</strong> on domain data (last resort).
          </li>
        </ul>

        <h3>Agents</h3>
        <p>
          An <strong>AI agent</strong> is an LLM in a loop with tools: the
          model decides what to do, calls a tool, gets a result, decides
          again, and continues until the task is done. Popular frameworks:
          LangChain, LlamaIndex, and Anthropic&rsquo;s own Claude Agent SDK.
          The main design decisions are:
        </p>
        <ul>
          <li>What tools does the agent have?</li>
          <li>How is its memory structured (scratchpad, vector store)?</li>
          <li>How do you keep it from spending unbounded compute/money?</li>
          <li>How do you evaluate whether it succeeded?</li>
        </ul>

        <hr />

        <h2>6. Generative AI beyond text</h2>
        <ul>
          <li>
            <strong>Images</strong> — Stable Diffusion, DALL·E 3, Midjourney,
            Flux. All diffusion-based, conditioned on text embeddings.
          </li>
          <li>
            <strong>Video</strong> — Sora (OpenAI), Veo (Google), Runway.
            Diffusion in space + time, or transformer + diffusion hybrids.
          </li>
          <li>
            <strong>Audio &amp; speech</strong> — Whisper (speech → text,
            open source), ElevenLabs and OpenAI TTS (text → speech), Suno and
            Udio (music).
          </li>
          <li>
            <strong>Code</strong> — GitHub Copilot, Claude Code, Cursor. Same
            underlying LLM tech, specialized fine-tunes and product
            surfaces.
          </li>
          <li>
            <strong>3D &amp; robotics</strong> — NeRFs and Gaussian Splatting
            for scene reconstruction; foundation models for robot control
            (RT-2, π0).
          </li>
        </ul>

        <hr />

        <h2>7. Evaluating models</h2>
        <p>
          &ldquo;Which model is best&rdquo; is a marketing question. The real
          question is &ldquo;which model is best <em>for my task</em>&rdquo;.
          Some standard benchmarks you&rsquo;ll see:
        </p>
        <ul>
          <li>
            <strong>MMLU</strong> — 57 subjects, multiple choice. General
            knowledge.
          </li>
          <li>
            <strong>GPQA</strong> — graduate-level physics/bio/chem
            questions.
          </li>
          <li>
            <strong>HumanEval, MBPP, SWE-bench</strong> — code generation
            and real GitHub issue solving.
          </li>
          <li>
            <strong>MATH, AIME</strong> — math competition problems.
          </li>
          <li>
            <strong>ARC-AGI</strong> — abstract reasoning puzzles designed
            to be hard for LLMs, easy for humans.
          </li>
          <li>
            <strong>LMSYS Chatbot Arena</strong> — humans blind-vote between
            two model responses. Elo-style leaderboard.
          </li>
        </ul>
        <p>
          For your own app you should build a small{' '}
          <strong>eval set</strong> of ~30&ndash;300 real prompts that
          matter to you, with expected behaviors. Run it against every
          candidate model and prompt change. This will beat any public
          benchmark for predicting your actual quality.
        </p>

        <hr />

        <h2>8. Tools &amp; frameworks in practice</h2>
        <ul>
          <li>
            <strong>PyTorch</strong> — dominant research + production DL
            framework.
          </li>
          <li>
            <strong>JAX</strong> — Google&rsquo;s numerical library with
            functional autograd + XLA compilation. Used inside DeepMind and
            for TPU-scale training.
          </li>
          <li>
            <strong>Hugging Face Transformers &amp; Datasets</strong> —
            standard library for loading open-weight models and datasets.
          </li>
          <li>
            <strong>scikit-learn</strong> — classical ML (linear models,
            trees, clustering). Still the right tool when you have tabular
            data and a few thousand rows.
          </li>
          <li>
            <strong>XGBoost / LightGBM</strong> — gradient-boosted trees.
            Still winning most Kaggle tabular competitions.
          </li>
          <li>
            <strong>LangChain / LlamaIndex / Claude Agent SDK</strong> — LLM
            application scaffolding.
          </li>
          <li>
            <strong>Weights &amp; Biases, MLflow</strong> — experiment
            tracking.
          </li>
          <li>
            <strong>Ollama, llama.cpp, vLLM</strong> — running open-weight
            LLMs locally or self-hosted.
          </li>
        </ul>

        <h3>A minimal PyTorch example</h3>
        <pre><code>{`import torch
from torch import nn

# a tiny 2-layer MLP for binary classification
model = nn.Sequential(
    nn.Linear(10, 32),
    nn.ReLU(),
    nn.Linear(32, 1),
)

x = torch.randn(64, 10)          # 64 samples, 10 features
y = torch.randint(0, 2, (64, 1)).float()

loss_fn = nn.BCEWithLogitsLoss()
opt = torch.optim.AdamW(model.parameters(), lr=1e-3)

for step in range(100):
    logits = model(x)             # forward
    loss = loss_fn(logits, y)     # measure
    opt.zero_grad()
    loss.backward()               # backprop
    opt.step()                    # update`}</code></pre>

        <h3>A minimal Claude API example</h3>
        <pre><code>{`from anthropic import Anthropic

client = Anthropic()

response = client.messages.create(
    model="claude-opus-4-7",
    max_tokens=1024,
    messages=[
        {"role": "user", "content": "Explain gradient descent in 3 sentences."}
    ],
)
print(response.content[0].text)`}</code></pre>

        <hr />

        <h2>9. Ethics, safety, alignment</h2>
        <p>
          These aren&rsquo;t optional side quests — they&rsquo;re core to
          shipping AI responsibly.
        </p>
        <ul>
          <li>
            <strong>Bias</strong> — models inherit biases from their
            training data. Loan approval, hiring, and medical models have
            all been shown to discriminate by race and gender in ways their
            training set reflected.
          </li>
          <li>
            <strong>Privacy</strong> — training data can be memorized and
            regurgitated. Don&rsquo;t train on private data you can&rsquo;t
            afford to leak.
          </li>
          <li>
            <strong>Misinformation &amp; deepfakes</strong> — image, audio,
            and video generation makes convincing fakes cheap.
          </li>
          <li>
            <strong>Alignment</strong> — the technical problem of getting
            models to actually do what humans want, especially as they get
            more capable. Anthropic and OpenAI both have dedicated
            alignment teams.
          </li>
          <li>
            <strong>Capability &amp; misuse</strong> — biosecurity, cyber,
            election manipulation. Frontier labs run pre-release red-team
            evaluations.
          </li>
          <li>
            <strong>Regulation</strong> — EU AI Act (in force from 2024,
            phased through 2027), US executive orders, UK AISI. Compliance
            is now part of product work.
          </li>
        </ul>

        <hr />

        <h2>10. A concrete learning path from here</h2>
        <ol>
          <li>
            <strong>Get intuition</strong> — watch 3Blue1Brown&rsquo;s{' '}
            <em>Neural Networks</em> series. ~4 hours, changes how you see
            the math.
          </li>
          <li>
            <strong>Build one thing by hand</strong> — Andrej
            Karpathy&rsquo;s <em>Neural Networks: Zero to Hero</em> YouTube
            series walks you from a scalar autograd engine to a small GPT.
            Skip nothing.
          </li>
          <li>
            <strong>Get formal</strong> — Andrew Ng&rsquo;s{' '}
            <em>Machine Learning Specialization</em> (Coursera) for
            classical ML, then the <em>Deep Learning Specialization</em>.
          </li>
          <li>
            <strong>Read the primary sources</strong> — the papers listed
            below, in order. Don&rsquo;t settle for blog summaries once
            you&rsquo;re past the basics.
          </li>
          <li>
            <strong>Ship something</strong> — a RAG chatbot over your own
            notes, an image classifier for something you care about, a tiny
            fine-tune. Nothing teaches like debugging a real model.
          </li>
        </ol>

        <hr />

        <h2>Sources &amp; further reading</h2>

        <h3>Landmark papers (read in order)</h3>
        <ul>
          <li>
            Turing (1950).{' '}
            <a
              href="https://academic.oup.com/mind/article/LIX/236/433/986238"
              target="_blank"
              rel="noreferrer"
            >
              Computing Machinery and Intelligence
            </a>
            .
          </li>
          <li>
            Rumelhart, Hinton, Williams (1986).{' '}
            <a
              href="https://www.nature.com/articles/323533a0"
              target="_blank"
              rel="noreferrer"
            >
              Learning representations by back-propagating errors
            </a>
            .
          </li>
          <li>
            Krizhevsky, Sutskever, Hinton (2012). AlexNet:{' '}
            <a
              href="https://papers.nips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html"
              target="_blank"
              rel="noreferrer"
            >
              ImageNet Classification with Deep Convolutional Neural
              Networks
            </a>
            .
          </li>
          <li>
            Vaswani et al. (2017).{' '}
            <a
              href="https://arxiv.org/abs/1706.03762"
              target="_blank"
              rel="noreferrer"
            >
              Attention Is All You Need
            </a>{' '}
            — the transformer paper.
          </li>
          <li>
            Devlin et al. (2018).{' '}
            <a
              href="https://arxiv.org/abs/1810.04805"
              target="_blank"
              rel="noreferrer"
            >
              BERT
            </a>
            .
          </li>
          <li>
            Brown et al. (2020).{' '}
            <a
              href="https://arxiv.org/abs/2005.14165"
              target="_blank"
              rel="noreferrer"
            >
              GPT-3: Language Models are Few-Shot Learners
            </a>
            .
          </li>
          <li>
            Kaplan et al. (2020).{' '}
            <a
              href="https://arxiv.org/abs/2001.08361"
              target="_blank"
              rel="noreferrer"
            >
              Scaling Laws for Neural Language Models
            </a>
            .
          </li>
          <li>
            Hoffmann et al. (2022).{' '}
            <a
              href="https://arxiv.org/abs/2203.15556"
              target="_blank"
              rel="noreferrer"
            >
              Training Compute-Optimal LLMs (Chinchilla)
            </a>
            .
          </li>
          <li>
            Ouyang et al. (2022).{' '}
            <a
              href="https://arxiv.org/abs/2203.02155"
              target="_blank"
              rel="noreferrer"
            >
              Training language models to follow instructions with human
              feedback
            </a>{' '}
            (InstructGPT / RLHF).
          </li>
          <li>
            Bai et al. (2022).{' '}
            <a
              href="https://arxiv.org/abs/2212.08073"
              target="_blank"
              rel="noreferrer"
            >
              Constitutional AI
            </a>{' '}
            (Anthropic).
          </li>
          <li>
            Wei et al. (2022).{' '}
            <a
              href="https://arxiv.org/abs/2201.11903"
              target="_blank"
              rel="noreferrer"
            >
              Chain-of-Thought Prompting
            </a>
            .
          </li>
          <li>
            Ho, Jain, Abbeel (2020).{' '}
            <a
              href="https://arxiv.org/abs/2006.11239"
              target="_blank"
              rel="noreferrer"
            >
              Denoising Diffusion Probabilistic Models
            </a>
            .
          </li>
        </ul>

        <h3>Books</h3>
        <ul>
          <li>
            Stuart Russell &amp; Peter Norvig — <em>Artificial Intelligence:
            A Modern Approach</em> (4th ed.). The textbook.
          </li>
          <li>
            Ian Goodfellow, Yoshua Bengio, Aaron Courville — <em>Deep
            Learning</em> (free at{' '}
            <a
              href="https://www.deeplearningbook.org/"
              target="_blank"
              rel="noreferrer"
            >
              deeplearningbook.org
            </a>
            ).
          </li>
          <li>
            Aurélien Géron — <em>Hands-On Machine Learning with Scikit-Learn,
            Keras &amp; TensorFlow</em>.
          </li>
          <li>
            Sebastian Raschka — <em>Build a Large Language Model (From
            Scratch)</em>.
          </li>
        </ul>

        <h3>Courses &amp; video</h3>
        <ul>
          <li>
            3Blue1Brown —{' '}
            <a
              href="https://www.3blue1brown.com/topics/neural-networks"
              target="_blank"
              rel="noreferrer"
            >
              Neural Networks
            </a>
            .
          </li>
          <li>
            Andrej Karpathy —{' '}
            <a
              href="https://karpathy.ai/zero-to-hero.html"
              target="_blank"
              rel="noreferrer"
            >
              Neural Networks: Zero to Hero
            </a>
            .
          </li>
          <li>
            Andrew Ng —{' '}
            <a
              href="https://www.coursera.org/specializations/machine-learning-introduction"
              target="_blank"
              rel="noreferrer"
            >
              Machine Learning Specialization
            </a>{' '}
            and{' '}
            <a
              href="https://www.coursera.org/specializations/deep-learning"
              target="_blank"
              rel="noreferrer"
            >
              Deep Learning Specialization
            </a>
            .
          </li>
          <li>
            Stanford CS231n (vision), CS224n (NLP), CS336 (LLMs from
            scratch) — lectures are on YouTube.
          </li>
          <li>
            fast.ai —{' '}
            <a
              href="https://course.fast.ai/"
              target="_blank"
              rel="noreferrer"
            >
              Practical Deep Learning for Coders
            </a>
            .
          </li>
        </ul>

        <h3>Documentation &amp; official guides</h3>
        <ul>
          <li>
            <a
              href="https://pytorch.org/tutorials/"
              target="_blank"
              rel="noreferrer"
            >
              PyTorch Tutorials
            </a>
          </li>
          <li>
            <a
              href="https://huggingface.co/learn"
              target="_blank"
              rel="noreferrer"
            >
              Hugging Face Learn
            </a>{' '}
            — free courses on NLP, RL, diffusion, agents.
          </li>
          <li>
            <a
              href="https://docs.anthropic.com/"
              target="_blank"
              rel="noreferrer"
            >
              Anthropic docs
            </a>{' '}
            (Claude API, prompt engineering).
          </li>
          <li>
            <a
              href="https://platform.openai.com/docs"
              target="_blank"
              rel="noreferrer"
            >
              OpenAI docs
            </a>
            .
          </li>
        </ul>

        <h3>News &amp; ongoing signal</h3>
        <ul>
          <li>
            <a
              href="https://arxiv.org/list/cs.LG/recent"
              target="_blank"
              rel="noreferrer"
            >
              arXiv cs.LG
            </a>{' '}
            and{' '}
            <a
              href="https://arxiv.org/list/cs.CL/recent"
              target="_blank"
              rel="noreferrer"
            >
              cs.CL
            </a>{' '}
            — where new papers actually appear first.
          </li>
          <li>
            <a
              href="https://paperswithcode.com/"
              target="_blank"
              rel="noreferrer"
            >
              Papers with Code
            </a>{' '}
            — papers linked to reference implementations and current SOTA.
          </li>
          <li>
            The Anthropic, OpenAI, Google DeepMind, and Meta AI research
            blogs.
          </li>
        </ul>

        <hr />

        <p className="text-white/50 text-sm">
          If any single section here starts feeling load-bearing for real
          work — RAG, fine-tuning, evals, agent design — that&rsquo;s a
          signal to spin up its own vault page and go deeper.
      </p>
    </>
  )
}
