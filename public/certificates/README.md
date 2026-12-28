# Certificate assets

Place the original certificate files in this folder. The gallery enables preview, open and
download actions for any certificate whose `asset` path in `src/data.ts` points at an existing
file. PDF and image files both work.

Until a file is present, the matching card shows an `AWAITING FILE` note rather than a
placeholder image — no substitute graphics are used.

## Machine Learning Specialization — Stanford University · DeepLearning.AI · Coursera

Completed 28 December 2026. Four credentials are represented as one grouped specialization
(one parent certificate plus three course certificates), so the gallery counts it once.

| Credential | File to add here | `asset` path in `src/data.ts` |
| --- | --- | --- |
| Specialization certificate | `machine-learning-specialization.pdf` | `/certificates/machine-learning-specialization.pdf` |
| Course 1 — Supervised Machine Learning: Regression and Classification | `supervised-machine-learning-regression-and-classification.pdf` | `/certificates/supervised-machine-learning-regression-and-classification.pdf` |
| Course 2 — Advanced Learning Algorithms | `advanced-learning-algorithms.pdf` | `/certificates/advanced-learning-algorithms.pdf` |
| Course 3 — Unsupervised Learning, Recommenders, Reinforcement Learning | `unsupervised-learning-recommenders-reinforcement-learning.pdf` | `/certificates/unsupervised-learning-recommenders-reinforcement-learning.pdf` |

To wire a file up, set the matching `asset` field on the `Machine Learning Specialization`
entry (and on the relevant `courses[]` item) in `src/data.ts`.

Do not add private or unverified materials.
