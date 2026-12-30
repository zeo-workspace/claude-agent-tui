# Changelog

All notable changes to claude-agent-tui will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

This project is a fork of [`@agentclientprotocol/claude-agent-acp`](https://github.com/agentclientprotocol/claude-agent-acp). The upstream tag it currently vendors is the `tag` field of [`.fork-provenance.json`](.fork-provenance.json) — first v0.39.0, re-anchored since; no version is repeated here, because a copy is what went stale.

## [0.17.20](https://github.com/zeo-workspace/claude-agent-tui/compare/v0.17.19...v0.17.20) (2026-12-30)


### Infrastructure

* **deps:** update the minor group, hono, minimatch and the actions ([#246](https://github.com/zeo-workspace/claude-agent-tui/issues/246)) ([d47cbaf](https://github.com/zeo-workspace/claude-agent-tui/commit/d47cbaf59b2850e202280bdd1d6e94554de9f2a4))

## [0.17.19](https://github.com/zeo-workspace/claude-agent-tui/compare/v0.17.18...v0.17.19) (2026-12-20)


### Fixed

* **deps:** bump hono to 4.13.27 ([#238](https://github.com/zeo-workspace/claude-agent-tui/issues/238)) ([41870c1](https://github.com/zeo-workspace/claude-agent-tui/commit/41870c117ee2700f9e77a6831aa5fa660ef550a9))


### Infrastructure

* **deps:** bump github/codeql-action/upload-sarif ([#234](https://github.com/zeo-workspace/claude-agent-tui/issues/234)) ([993f69b](https://github.com/zeo-workspace/claude-agent-tui/commit/993f69bc739394a9cbfdf75d86dc5afae27a2f56))
* **deps:** bump googleapis/release-please-action from 5.0.0 to 5.0.2 ([#233](https://github.com/zeo-workspace/claude-agent-tui/issues/233)) ([1ac2fb0](https://github.com/zeo-workspace/claude-agent-tui/commit/1ac2fb034140ca122f66bba7b2fa2d24c861e38a))
* **deps:** bump hono from 4.13.23 to 4.13.27 ([#236](https://github.com/zeo-workspace/claude-agent-tui/issues/236)) ([4d40bc7](https://github.com/zeo-workspace/claude-agent-tui/commit/4d40bc77e9aed8b4f7a09ad2a6857c96356c6d77))
* **deps:** bump the minor group with 6 updates ([#235](https://github.com/zeo-workspace/claude-agent-tui/issues/235)) ([ef1e33a](https://github.com/zeo-workspace/claude-agent-tui/commit/ef1e33a5906249db0cde2c0e86700dce6d80afcf))

## [0.17.18](https://github.com/zeo-workspace/claude-agent-tui/compare/v0.17.17...v0.17.18) (2026-12-17)


### Fixed

* parity round 28 -- claude 2.1.349 screens, account dialog, no bundled CLI ([#231](https://github.com/zeo-workspace/claude-agent-tui/issues/231)) ([14927e2](https://github.com/zeo-workspace/claude-agent-tui/commit/14927e2350fe23289883c755f91b232d3742dff1))

## [0.17.17](https://github.com/zeo-workspace/claude-agent-tui/compare/v0.17.16...v0.17.17) (2026-12-12)


### Fixed

* **engine:** fail a prompt at once when claude does not know its slash command (item 267) ([#229](https://github.com/zeo-workspace/claude-agent-tui/issues/229)) ([78a98dd](https://github.com/zeo-workspace/claude-agent-tui/commit/78a98dd02428bd47736826267d50ff7a74d31fdf))

## [0.17.16](https://github.com/zeo-workspace/claude-agent-tui/compare/v0.17.15...v0.17.16) (2026-12-12)


### Infrastructure

* **deps:** bump @babel/runtime from 7.29.16 to 7.29.17 ([#220](https://github.com/zeo-workspace/claude-agent-tui/issues/220)) ([985c0d5](https://github.com/zeo-workspace/claude-agent-tui/commit/985c0d5693a43929f7cc8bbd0214f88b0bb61b70))
* **deps:** bump actions/setup-node from 7.1.0 to 7.2.0 ([#217](https://github.com/zeo-workspace/claude-agent-tui/issues/217)) ([00643da](https://github.com/zeo-workspace/claude-agent-tui/commit/00643daee25e3c8df04eed7162d1134e2d4c2e2e))
* **deps:** bump cross-spawn from 7.1.1 to 7.1.2 ([#219](https://github.com/zeo-workspace/claude-agent-tui/issues/219)) ([0f4e37b](https://github.com/zeo-workspace/claude-agent-tui/commit/0f4e37b3050945fb85c689658808ae51a5d6538e))
* **deps:** bump the minor group with 3 updates ([#218](https://github.com/zeo-workspace/claude-agent-tui/issues/218)) ([ec54a09](https://github.com/zeo-workspace/claude-agent-tui/commit/ec54a09623439335ef28bf1c8e72b1714749d1e8))

## [0.17.15](https://github.com/zeo-workspace/claude-agent-tui/compare/v0.17.14...v0.17.15) (2026-12-12)


### Fixed

* **engine:** resume claude on a loaded session's first prompt; baseline the detector after resume (item 266) ([#227](https://github.com/zeo-workspace/claude-agent-tui/issues/227)) ([f3ac3bf](https://github.com/zeo-workspace/claude-agent-tui/commit/f3ac3bf7756816ebbe72b1c52d0cf18a9f839ed6))
* **engine:** seed onboarding; fail the prompt on the folder-trust check ([#225](https://github.com/zeo-workspace/claude-agent-tui/issues/225)) ([8c4d2f1](https://github.com/zeo-workspace/claude-agent-tui/commit/8c4d2f126de91374b8a055f9556d791585ea13f4))

## [0.17.14](https://github.com/zeo-workspace/claude-agent-tui/compare/v0.17.13...v0.17.14) (2026-12-12)


### Fixed

* **gate:** ask before a skill's embedded shell command runs (item 253) ([#223](https://github.com/zeo-workspace/claude-agent-tui/issues/223)) ([dd42b7e](https://github.com/zeo-workspace/claude-agent-tui/commit/dd42b7ec0454cb2e43ea7ac29f695b4c871260d6))

## [0.17.13](https://github.com/zeo-workspace/claude-agent-tui/compare/v0.17.12...v0.17.13) (2026-12-11)


### Fixed

* parity round 27 -- the gate survives resume, subagent tools reach the client, 2.1.341 dialogs ([09481b5](https://github.com/zeo-workspace/claude-agent-tui/commit/09481b5e6a48cb85ead8a622cfc89f6beb3fcc5c))

## [0.17.12](https://github.com/zeo-workspace/claude-agent-tui/compare/v0.17.11...v0.17.12) (2026-12-10)


### Infrastructure

* **deps:** agent SDK 0.3.341 and ACP SDK 2.14.0, re-anchored on upstream c52bf4f0 ([#216](https://github.com/zeo-workspace/claude-agent-tui/issues/216)) ([acd8ec8](https://github.com/zeo-workspace/claude-agent-tui/commit/acd8ec8ebab91e394cd4e7a73999706a67f658fe))
* **publish:** the npm pin was not the cause of ENEEDAUTH ([#215](https://github.com/zeo-workspace/claude-agent-tui/issues/215)) ([f11908d](https://github.com/zeo-workspace/claude-agent-tui/commit/f11908dd41909f4e42146031b396afb30ec11d2f))
* **publish:** trusted publishing on the runner's npm, not a pinned 11.17.0 ([#213](https://github.com/zeo-workspace/claude-agent-tui/issues/213)) ([1e57cb3](https://github.com/zeo-workspace/claude-agent-tui/commit/1e57cb3fe66a330a9e416fca05718ce450af15b1))

## [0.17.11](https://github.com/zeo-workspace/claude-agent-tui/compare/v0.17.10...v0.17.11) (2026-12-10)


### Fixed

* **deps:** override minimatch to 11.0.10 (GHSA-3924-r96c-gp9w) ([#212](https://github.com/zeo-workspace/claude-agent-tui/issues/212)) ([3866582](https://github.com/zeo-workspace/claude-agent-tui/commit/3866582f1140e5be098f05f0e745e9ae3e743063))


### Infrastructure

* **deps:** bump trufflesecurity/trufflehog from 3.100.0 to 3.100.1 ([22f549b](https://github.com/zeo-workspace/claude-agent-tui/commit/22f549b55e2d80f66302c8ee10fcb5972c6f2ef8))
* the trufflehog scanner version follows the action pin (3.100.1) ([8592ce6](https://github.com/zeo-workspace/claude-agent-tui/commit/8592ce650a8776eec001bb5713925e845eda3e16))

## [0.17.10](https://github.com/zeo-workspace/claude-agent-tui/compare/v0.17.9...v0.17.10) (2026-12-06)


### Fixed

* **deps:** override minimatch to 11.0.8 ([09100fc](https://github.com/zeo-workspace/claude-agent-tui/commit/09100fc942844996e5e40c0693c86bf37134e291))
* **deps:** override minimatch to 11.0.8 (GHSA-cf2h-pxjq-68xw, GHSA-c859-jr93-m5j4) ([5283fd9](https://github.com/zeo-workspace/claude-agent-tui/commit/5283fd96e6d37522824cda7fa427d6cc20afdbd6))


### Infrastructure

* **deps:** bump anchore/sbom-action from 0.24.3 to 0.24.4 ([6674bd4](https://github.com/zeo-workspace/claude-agent-tui/commit/6674bd4e06f4a596f7010d67a8993fac09243692))
* **deps:** bump github/codeql-action/upload-sarif ([e30c4bf](https://github.com/zeo-workspace/claude-agent-tui/commit/e30c4bfbf7e86637944ec131eb26765aecaaf91b))
* **deps:** bump sigstore/cosign-installer from 4.1.3 to 4.1.4 ([2d04df1](https://github.com/zeo-workspace/claude-agent-tui/commit/2d04df17454759ce1df97a7b3c20f415b1148f23))

## [0.17.9](https://github.com/zeo-workspace/claude-agent-tui/compare/v0.17.8...v0.17.9) (2026-12-02)


### Fixed

* **sessions:** follow CLAUDE_CONFIG_DIR for transcripts, user agents, commands and plugins ([#204](https://github.com/zeo-workspace/claude-agent-tui/issues/204)) ([bf135a3](https://github.com/zeo-workspace/claude-agent-tui/commit/bf135a3afcf38141152b63da774fa3143551325e))


### Infrastructure

* checkouts drop their credentials; the release App token asks only for what it uses ([#202](https://github.com/zeo-workspace/claude-agent-tui/issues/202)) ([1002392](https://github.com/zeo-workspace/claude-agent-tui/commit/100239278d53ca0e6182816aa52056cd5a34b7d4))

## [0.17.8](https://github.com/zeo-workspace/claude-agent-tui/compare/v0.17.7...v0.17.8) (2026-11-29)


### Documentation

* README tracks Agent SDK 0.3.331; release notes point at CHANGELOG.md ([#200](https://github.com/zeo-workspace/claude-agent-tui/issues/200)) ([2a6ad1d](https://github.com/zeo-workspace/claude-agent-tui/commit/2a6ad1d71d0e0373b9aaa040688b33c0cb6093bb))


### Infrastructure

* **deps:** ACP SDK 2.12.0, agent SDK 0.3.332, and the dev toolchain at latest ([#201](https://github.com/zeo-workspace/claude-agent-tui/issues/201)) ([b8d0a1f](https://github.com/zeo-workspace/claude-agent-tui/commit/b8d0a1f0728b82987318061028d63ffabf984787))
* **deps:** bump actions/create-github-app-token from 3.3.0 to 3.4.0 ([#195](https://github.com/zeo-workspace/claude-agent-tui/issues/195)) ([ff5858d](https://github.com/zeo-workspace/claude-agent-tui/commit/ff5858d6aa15c3c94b9047bbb6c975af73f98ed7))
* **deps:** bump ossf/scorecard-action from 2.5.0 to 2.6.0 ([#197](https://github.com/zeo-workspace/claude-agent-tui/issues/197)) ([240259b](https://github.com/zeo-workspace/claude-agent-tui/commit/240259b1d59db4de477c17a4a264cecfbd7e6bb2))
* **deps:** bump the minor group with 5 updates ([#198](https://github.com/zeo-workspace/claude-agent-tui/issues/198)) ([a300331](https://github.com/zeo-workspace/claude-agent-tui/commit/a3003310ec564f02035b4a4fc8232cd71028ee22))
* **deps:** bump trufflesecurity/trufflehog from 3.99.9 to 3.100.0 ([#196](https://github.com/zeo-workspace/claude-agent-tui/issues/196)) ([46e2494](https://github.com/zeo-workspace/claude-agent-tui/commit/46e2494f5de66cffdeb805bc4c1d10ff5dec0c47))

## [0.17.7](https://github.com/zeo-workspace/claude-agent-tui/compare/v0.17.6...v0.17.7) (2026-11-25)


### Fixed

* relay claude's --add-dir trust dialog to the client; a re-spawn kills the previous claude ([#192](https://github.com/zeo-workspace/claude-agent-tui/issues/192)) ([806435d](https://github.com/zeo-workspace/claude-agent-tui/commit/806435d65ab69a5a96cae516ac55b35ca289100a))

## [0.17.6](https://github.com/zeo-workspace/claude-agent-tui/compare/v0.17.5...v0.17.6) (2026-11-25)


### Infrastructure

* **deps:** bump @babel/runtime from 7.29.13 to 7.29.14 ([#186](https://github.com/zeo-workspace/claude-agent-tui/issues/186)) ([9016a27](https://github.com/zeo-workspace/claude-agent-tui/commit/9016a278a9f14d55230ba1d19cd5a110fcf19f5d))
* **deps:** bump encodeurl from 2.0.1 to 2.0.3 ([#187](https://github.com/zeo-workspace/claude-agent-tui/issues/187)) ([bef9847](https://github.com/zeo-workspace/claude-agent-tui/commit/bef984796e15f7ab5e1eea57bfdca8e640a0c8b8))
* **deps:** bump google/osv-scanner-action/osv-scanner-action ([#183](https://github.com/zeo-workspace/claude-agent-tui/issues/183)) ([d560061](https://github.com/zeo-workspace/claude-agent-tui/commit/d56006191d521669905e36f1faa3773b8d039fd6))
* **deps:** bump the minor group across 1 directory with 24 updates ([#190](https://github.com/zeo-workspace/claude-agent-tui/issues/190)) ([63c5214](https://github.com/zeo-workspace/claude-agent-tui/commit/63c52145fb151f1ef311563c58bd26a2c865ead5))
* **deps:** bump trufflesecurity/trufflehog from 3.99.8 to 3.99.9 ([#184](https://github.com/zeo-workspace/claude-agent-tui/issues/184)) ([126c2ad](https://github.com/zeo-workspace/claude-agent-tui/commit/126c2ada61f00af2b367259043cb35eefc82a491))

## [0.17.5](https://github.com/zeo-workspace/claude-agent-tui/compare/v0.17.4...v0.17.5) (2026-11-25)


### Fixed

* **gate:** fail closed when the permission hook cannot answer; pin the classic renderer; Fable 5.2; agent SDK 0.3.331 ([#188](https://github.com/zeo-workspace/claude-agent-tui/issues/188)) ([630706a](https://github.com/zeo-workspace/claude-agent-tui/commit/630706a1cffd80e6947adfd6aeb596563f7f8fcf))

## [0.17.4](https://github.com/zeo-workspace/claude-agent-tui/compare/v0.17.3...v0.17.4) (2026-11-14)


### Fixed

* **gate:** deny before claude gives up on the permission hook ([97b55d4](https://github.com/zeo-workspace/claude-agent-tui/commit/97b55d491617291481e477b3b1d184b296d13e3f))

## [0.17.3](https://github.com/zeo-workspace/claude-agent-tui/compare/v0.17.2...v0.17.3) (2026-11-13)


### Infrastructure

* **deps:** bump @babel/runtime from 7.29.10 to 7.29.14 ([#178](https://github.com/zeo-workspace/claude-agent-tui/issues/178)) ([5cc238d](https://github.com/zeo-workspace/claude-agent-tui/commit/5cc238d9154efcef7fe5d14f6721378fb67c7c94))
* **deps:** bump github/codeql-action/upload-sarif ([#174](https://github.com/zeo-workspace/claude-agent-tui/issues/174)) ([13a4165](https://github.com/zeo-workspace/claude-agent-tui/commit/13a41655575098aba14011067695a5b214559b72))
* **deps:** bump sigstore/cosign-installer from 4.1.2 to 4.1.3 ([#176](https://github.com/zeo-workspace/claude-agent-tui/issues/176)) ([f64e257](https://github.com/zeo-workspace/claude-agent-tui/commit/f64e25728229d2e0e93ffd276b1504401524102d))
* **deps:** bump the minor group with 9 updates ([#177](https://github.com/zeo-workspace/claude-agent-tui/issues/177)) ([45fd20a](https://github.com/zeo-workspace/claude-agent-tui/commit/45fd20a91fadf0c24e262a364e379e814b1a491f))
* **deps:** bump trufflesecurity/trufflehog from 3.99.7 to 3.99.8 ([#175](https://github.com/zeo-workspace/claude-agent-tui/issues/175)) ([4b12adf](https://github.com/zeo-workspace/claude-agent-tui/commit/4b12adf8fe9da751e45f51b8b709188b7782e26d))

## [0.17.2](https://github.com/zeo-workspace/claude-agent-tui/compare/v0.17.1...v0.17.2) (2026-11-09)


### Fixed

* **wave1:** show the plan on current models; agent SDK 0.3.319 ([#171](https://github.com/zeo-workspace/claude-agent-tui/issues/171)) ([1a4651a](https://github.com/zeo-workspace/claude-agent-tui/commit/1a4651a4b12d4e3c556d1a57bfe80638109c1c25))

## [0.17.1](https://github.com/zeo-workspace/claude-agent-tui/compare/v0.17.0...v0.17.1) (2026-11-09)


### Infrastructure

* **deps:** bump encodeurl from 2.0.0 to 2.0.1 ([#169](https://github.com/zeo-workspace/claude-agent-tui/issues/169)) ([ea1d3a3](https://github.com/zeo-workspace/claude-agent-tui/commit/ea1d3a330e02d14a9b1acd12f7c76c52abfcbefc))
* **deps:** bump the minor group with 17 updates ([#168](https://github.com/zeo-workspace/claude-agent-tui/issues/168)) ([3777c84](https://github.com/zeo-workspace/claude-agent-tui/commit/3777c84aa715b71b9ddfdde6b7db2305da1a87fe))

## [0.17.0](https://github.com/zeo-workspace/claude-agent-tui/compare/v0.16.5...v0.17.0) (2026-11-04)


### Added

* **071:** tui on ACP SDK 2.x, agent SDK 0.3.31x, @anthropic-ai/sdk 1.x ([e619cd8](https://github.com/zeo-workspace/claude-agent-tui/commit/e619cd8cf22fb8c6b7e8c361554f0cdabf968bde))


### Infrastructure

* **071:** release as 0.17.0 ([#167](https://github.com/zeo-workspace/claude-agent-tui/issues/167)) ([00c10f9](https://github.com/zeo-workspace/claude-agent-tui/commit/00c10f9db36110749e1eead719f6370c9de6ca84))

## [0.16.5](https://github.com/zeo-workspace/claude-agent-tui/compare/v0.16.4...v0.16.5) (2026-11-02)


### Fixed

* **deps:** override minimatch to 11.0.1 (GHSA-g3hv-75wg-m249) ([a9e1d88](https://github.com/zeo-workspace/claude-agent-tui/commit/a9e1d885229cb56bfe5c03a105574db5864eb106))


### Infrastructure

* **deps:** bump qs from 6.16.1 to 6.17.1 ([4b8aa0d](https://github.com/zeo-workspace/claude-agent-tui/commit/4b8aa0dfe0b122f8df44e90db8cbf7878d3e1e6a))

## [0.16.4](https://github.com/zeo-workspace/claude-agent-tui/compare/v0.16.3...v0.16.4) (2026-11-02)


### Infrastructure

* **deps:** bump actions/create-github-app-token from 3.2.0 to 3.3.0 ([e33c6f7](https://github.com/zeo-workspace/claude-agent-tui/commit/e33c6f7a67ed22ba1c332700f61c3cb9787749d8))
* **deps:** bump fast-uri from 3.1.8 to 3.1.9 ([10c5140](https://github.com/zeo-workspace/claude-agent-tui/commit/10c514013f2101f7562c76b59f91c9b2fa0b35af))
* **deps:** bump github/codeql-action/upload-sarif ([860fc52](https://github.com/zeo-workspace/claude-agent-tui/commit/860fc52ebfb45e80784d944357e30ccf606a4353))
* **deps:** bump google/osv-scanner-action/osv-scanner-action ([45fdab8](https://github.com/zeo-workspace/claude-agent-tui/commit/45fdab82559ac7d85d3d83e8d20d69211b6f0df9))
* **deps:** bump ossf/scorecard-action from 2.4.4 to 2.5.0 ([a1a8af0](https://github.com/zeo-workspace/claude-agent-tui/commit/a1a8af03c77567a4bb153cb9be0c9d06a256eccc))
* **deps:** bump the minor group across 1 directory with 19 updates ([3041568](https://github.com/zeo-workspace/claude-agent-tui/commit/3041568c876bac3116d669e02f0a7ff3c292b6e5))
* **deps:** bump trufflesecurity/trufflehog from 3.99.2 to 3.99.7 ([8333cde](https://github.com/zeo-workspace/claude-agent-tui/commit/8333cdedf514af301c13d5d98510f3130748f24c))
* run trufflehog scanner 3.99.7 to match the pinned action ([c061bbd](https://github.com/zeo-workspace/claude-agent-tui/commit/c061bbd04dd5dfeea2d8007732203c6c8df71840))

## [0.16.3](https://github.com/zeo-workspace/claude-agent-tui/compare/v0.16.2...v0.16.3) (2026-10-29)


### Fixed

* zod 4.6.7, fast mode on any model, tool titles, session delete, legacy ultracode ([#154](https://github.com/zeo-workspace/claude-agent-tui/issues/154)) ([43a4dfe](https://github.com/zeo-workspace/claude-agent-tui/commit/43a4dfec5a0aac4df2e82d7c67c561773ce4c9df))

## [0.16.2](https://github.com/zeo-workspace/claude-agent-tui/compare/v0.16.1...v0.16.2) (2026-10-22)


### Infrastructure

* attach the Gentoo bundle to an existing release on dispatch ([bd3f60a](https://github.com/zeo-workspace/claude-agent-tui/commit/bd3f60a66333c1f464ef59dc7b18d710dc5d3dea))

## [0.16.1](https://github.com/zeo-workspace/claude-agent-tui/compare/v0.16.0...v0.16.1) (2026-10-22)


### Infrastructure

* **deps:** bump github/codeql-action/upload-sarif ([024b665](https://github.com/zeo-workspace/claude-agent-tui/commit/024b665da3bb95db56c496fedd5ebaac2d30346c))
* **deps:** bump the minor group with 2 updates ([7b53ec2](https://github.com/zeo-workspace/claude-agent-tui/commit/7b53ec2d12c5db14b3e49199b85e1788547de4bb))
* **deps:** bump trufflesecurity/trufflehog from 3.99.0 to 3.99.2 ([4701d29](https://github.com/zeo-workspace/claude-agent-tui/commit/4701d295db53242756abd3011e82e728c07de9c6))
* run trufflehog scanner 3.99.2 to match the pinned action ([334d476](https://github.com/zeo-workspace/claude-agent-tui/commit/334d4769b26f92af598707aae65095be9f82d364))

## [0.16.0](https://github.com/zeo-workspace/claude-agent-tui/compare/v0.15.1...v0.16.0) (2026-10-14)


### Added

* **deps:** bump claude-agent-sdk to 0.3.296 and the ACP SDK to 1.8.0 ([1985830](https://github.com/zeo-workspace/claude-agent-tui/commit/19858308ea9d0fc5848e344be30f8f4e05f366e6))


### Fixed

* **replay:** hide inter-agent meta messages and replay history hidden by a compaction ([634d541](https://github.com/zeo-workspace/claude-agent-tui/commit/634d5414251a7c2e502717e5a7176bacf8c1333a))


### Infrastructure

* **deps:** bump @babel/runtime from 7.29.7 to 7.29.10 ([bb71409](https://github.com/zeo-workspace/claude-agent-tui/commit/bb71409a474be96513b55fc7d4ce20222ff0268d))
* **deps:** bump actions/setup-node from 7.0.0 to 7.1.0 ([b512446](https://github.com/zeo-workspace/claude-agent-tui/commit/b51244601c262967526e3e4eaa10324111d8a57d))
* **deps:** bump actions/upload-artifact from 7.0.1 to 7.0.2 ([7fc2c18](https://github.com/zeo-workspace/claude-agent-tui/commit/7fc2c18bcbc2ba00178e421379dc602d9bf69d5d))
* **deps:** bump anchore/sbom-action from 0.24.2 to 0.24.3 ([3cc2c9d](https://github.com/zeo-workspace/claude-agent-tui/commit/3cc2c9d9f5af30ee7e8e0b019f5a49732bfded8a))
* **deps:** bump github/codeql-action/upload-sarif ([a1aae2b](https://github.com/zeo-workspace/claude-agent-tui/commit/a1aae2b1af62a692c9534142064e2cdfc4e956d3))
* **deps:** bump the minor dependency group and skip mcp_tool_listing blocks ([1ad83af](https://github.com/zeo-workspace/claude-agent-tui/commit/1ad83af1650d1c41bbbe4d8aa3ec704a5de0fbd1))
* **deps:** bump trufflesecurity/trufflehog from 3.97.5 to 3.99.0 ([0c97036](https://github.com/zeo-workspace/claude-agent-tui/commit/0c9703649de484b4aebbd12b05a0b5ba45c9c97b))
* **trufflehog:** move the scanner version with the action pin ([4b22196](https://github.com/zeo-workspace/claude-agent-tui/commit/4b2219666c64fd2f63aea97ccdc97abf9cb0a140))

## [0.15.1](https://github.com/zeo-workspace/claude-agent-tui/compare/v0.15.0...v0.15.1) (2026-10-14)


### Fixed

* **bash:** keep a backgrounded terminal running and report the real exit code ([1e6e328](https://github.com/zeo-workspace/claude-agent-tui/commit/1e6e3285856db1962f04e6c59a311cb548f2b33f))
* **load:** restore the permission mode a loaded thread was last in ([cbe7e30](https://github.com/zeo-workspace/claude-agent-tui/commit/cbe7e30638a3d9317b8dff034932b70cb85e7faf))


### Infrastructure

* **dependabot:** re-register version updates after the org transfer ([f8e1b52](https://github.com/zeo-workspace/claude-agent-tui/commit/f8e1b52f2af8d1966a3f6af11eff49ae5fcdd9f5))

## [0.15.0](https://github.com/zeo-workspace/claude-agent-tui/compare/v0.14.13...v0.15.0) (2026-10-14)


### Added

* **ultracode:** make Ultracode a switch driven by /effort ultracode on|off ([c9efc66](https://github.com/zeo-workspace/claude-agent-tui/commit/c9efc663d9fe661bdd0d29072152b204c1ebb520))


### Fixed

* **catalog:** read the model list without a model turn or user hooks ([772aba0](https://github.com/zeo-workspace/claude-agent-tui/commit/772aba00ae7c365cbd8df9215eb6bbcd263a1d1d))
* **models:** size Haiku 5.5 at 1M and make the catalogue tests hermetic ([548198b](https://github.com/zeo-workspace/claude-agent-tui/commit/548198b5e609cac5e84cbea17ea579249dac18ce))

## [0.14.13](https://github.com/zeo-workspace/claude-agent-tui/compare/v0.14.12...v0.14.13) (2026-10-11)


### Documentation

* **changelog:** point the fork note at .fork-provenance.json instead of a stale tag ([#127](https://github.com/zeo-workspace/claude-agent-tui/issues/127)) ([638b037](https://github.com/zeo-workspace/claude-agent-tui/commit/638b037cd703c2ff54e15078f0d089814843de5c))

## [0.14.12](https://github.com/zeo-workspace/claude-agent-tui/compare/v0.14.11...v0.14.12) (2026-10-08)


### Infrastructure

* **release:** authenticate the release App by client ID ([#126](https://github.com/zeo-workspace/claude-agent-tui/issues/126)) ([ddffd06](https://github.com/zeo-workspace/claude-agent-tui/commit/ddffd06ad96beedda2913616071a30eb76e9fcd2))
* **release:** open release PRs with a GitHub App token ([#124](https://github.com/zeo-workspace/claude-agent-tui/issues/124)) ([1f27d8f](https://github.com/zeo-workspace/claude-agent-tui/commit/1f27d8f788c50f50deb9871f161c307a4cc1f91b))

## [0.14.11](https://github.com/zeo-workspace/claude-agent-tui/compare/v0.14.10...v0.14.11) (2026-10-04)


### Documentation

* drop the parity-status clause from the package description ([77bf7ef](https://github.com/zeo-workspace/claude-agent-tui/commit/77bf7ef674d4b8ace169158279282b6206f77267))

## [0.14.10](https://github.com/zeo-workspace/claude-agent-tui/compare/v0.14.9...v0.14.10) (2026-10-04)


### Documentation

* drop the Status section from the README ([9fb6ce0](https://github.com/zeo-workspace/claude-agent-tui/commit/9fb6ce0ba5b67422074f0334c6fb10195d9173e7))

## [0.14.9](https://github.com/zeo-workspace/claude-agent-tui/compare/v0.14.8...v0.14.9) (2026-10-04)


### Documentation

* fit the npm description within the registry's 255 characters ([ba9c8ec](https://github.com/zeo-workspace/claude-agent-tui/commit/ba9c8ec7c5a0bc8911e8c28f99658152d91d2cf9))

## [0.14.8](https://github.com/zeo-workspace/claude-agent-tui/compare/v0.14.7...v0.14.8) (2026-10-04)


### Documentation

* state the project's status, and install through the published binary ([10cf464](https://github.com/zeo-workspace/claude-agent-tui/commit/10cf464514b7a220eddae3a93d2de6dde7e76967))

## [0.14.7](https://github.com/zeo-workspace/claude-agent-tui/compare/v0.14.6...v0.14.7) (2026-10-04)


### Fixed

* **replay:** stop replaying a background task's notification as a prompt ([e276a3f](https://github.com/zeo-workspace/claude-agent-tui/commit/e276a3fd479ddb3f9000b0d9420a067ca60f51d1))

## [0.14.6](https://github.com/zeo-workspace/claude-agent-tui/compare/v0.14.5...v0.14.6) (2026-10-03)


### Fixed

* **deps:** @modelcontextprotocol/sdk 1.31.0 -&gt; 1.32.0, clearing GHSA-22jm-h49p-29qw and GHSA-6prh-2h8m-c8cw ([570ed57](https://github.com/zeo-workspace/claude-agent-tui/commit/570ed576bb9ddd552f567cda17088dd211e99ef6))

## [0.14.5](https://github.com/zeo-workspace/claude-agent-tui/compare/v0.14.4...v0.14.5) (2026-10-03)


### Fixed

* **deps:** @modelcontextprotocol/sdk 1.30.0 -&gt; 1.31.0, clearing GHSA-6qxp-vccf-f47h ([ab6f252](https://github.com/zeo-workspace/claude-agent-tui/commit/ab6f252670099910ca65e29c20891863395a2baf))


### Infrastructure

* point repository URLs at the zeo-workspace organization ([f68cd1e](https://github.com/zeo-workspace/claude-agent-tui/commit/f68cd1e95325c16c0796a7b71dd15e35b7ec6517))
* run the gitleaks CLI instead of gitleaks-action ([7e092b3](https://github.com/zeo-workspace/claude-agent-tui/commit/7e092b3e30d14e307132e0dd4f54e663f1f81025))

## [0.14.4](https://github.com/lucascouts/claude-agent-tui/compare/v0.14.3...v0.14.4) (2026-09-30)


### Fixed

* **deps:** @agentclientprotocol/sdk 1.4.0 -&gt; 1.5.1, and hono with it ([4476f83](https://github.com/lucascouts/claude-agent-tui/commit/4476f833c3a2c159132f4edc14aca80488358563))

## [0.14.3](https://github.com/lucascouts/claude-agent-tui/compare/v0.14.2...v0.14.3) (2026-09-26)


### Fixed

* **permissions:** honor permissions.disableBypassPermissionsMode ([071278d](https://github.com/lucascouts/claude-agent-tui/commit/071278d15d5e1f125c3751a75e89b61a29d1e7f5))

## [0.14.2](https://github.com/lucascouts/claude-agent-tui/compare/v0.14.1...v0.14.2) (2026-09-26)


### Infrastructure

* **deps:** bump the minor group with 8 updates ([#107](https://github.com/lucascouts/claude-agent-tui/issues/107)) ([9a4f7e6](https://github.com/lucascouts/claude-agent-tui/commit/9a4f7e6e9000903efd2b2b0124e846247f8d7238))

## [0.14.1](https://github.com/lucascouts/claude-agent-tui/compare/v0.14.0...v0.14.1) (2026-09-26)


### Fixed

* **replay:** replay marker-only slash skill prompts ([d5fefc0](https://github.com/lucascouts/claude-agent-tui/commit/d5fefc0c6ba9409a8df677ae8ee02a775eb90464))
* **startup:** keep the agent starting when the managed-policy tier cannot be read ([05a13b2](https://github.com/lucascouts/claude-agent-tui/commit/05a13b2dcd17d1221b39e9d643884c2bce09611d))
* **tools:** render Write calls that use the path/file_text aliases ([bffe5a2](https://github.com/lucascouts/claude-agent-tui/commit/bffe5a239ac1785b239dc86fd90195da10d2d731))


### Infrastructure

* **deps:** bump fast-uri from 3.1.7 to 3.1.8 ([#108](https://github.com/lucascouts/claude-agent-tui/issues/108)) ([b70da7c](https://github.com/lucascouts/claude-agent-tui/commit/b70da7c80b2fad264df1e6fd003c782a97ae3ab8))
* **deps:** bump github/codeql-action/upload-sarif ([#106](https://github.com/lucascouts/claude-agent-tui/issues/106)) ([23a29f3](https://github.com/lucascouts/claude-agent-tui/commit/23a29f353d414273bbc3fa5d3f1d075f2f2a04bf))
* **deps:** bump google/osv-scanner-action/osv-scanner-action ([#104](https://github.com/lucascouts/claude-agent-tui/issues/104)) ([a47b4a1](https://github.com/lucascouts/claude-agent-tui/commit/a47b4a1dfb576a0f07bd86bfd1360bf40f75d4e8))
* **deps:** bump trufflesecurity/trufflehog from 3.97.4 to 3.97.5 ([#105](https://github.com/lucascouts/claude-agent-tui/issues/105)) ([fa3175d](https://github.com/lucascouts/claude-agent-tui/commit/fa3175d0c736f3a6b4a21fdb24cc332e6d11b5b2))

## [0.14.0](https://github.com/lucascouts/claude-agent-tui/compare/v0.13.3...v0.14.0) (2026-09-23)


### Added

* **models:** read the picker from the CLI instead of curating it by hand ([711e684](https://github.com/lucascouts/claude-agent-tui/commit/711e684d60f854f93c8fbc11ec34e0b77af3f76a))


### Fixed

* **lint:** drop the MODEL_CATALOG import the live catalogue made unused ([82fa02a](https://github.com/lucascouts/claude-agent-tui/commit/82fa02afb6b85f5ed12f69ac3eecc77d8011f1f9))
* **models:** report the catalogue fallback on `log`, once per process ([df2add8](https://github.com/lucascouts/claude-agent-tui/commit/df2add82e768a0a88d4c6874cf2e38fbd09a48f7))


### Infrastructure

* **gitignore:** ignore .epic/, once ([7a8be1f](https://github.com/lucascouts/claude-agent-tui/commit/7a8be1fb9ad0e22ae7e7636a5b164235d1679402))

## [0.13.3](https://github.com/lucascouts/claude-agent-tui/compare/v0.13.2...v0.13.3) (2026-09-19)


### Infrastructure

* **deps:** bump github/codeql-action/upload-sarif ([#100](https://github.com/lucascouts/claude-agent-tui/issues/100)) ([11998ed](https://github.com/lucascouts/claude-agent-tui/commit/11998eda26fd9213fd3dcca3c9da5a53c97ff1c5))
* **deps:** bump the minor group with 14 updates ([#101](https://github.com/lucascouts/claude-agent-tui/issues/101)) ([8bd857f](https://github.com/lucascouts/claude-agent-tui/commit/8bd857ff58563399ea693d747e1567b0697a487b))

## [0.13.2](https://github.com/lucascouts/claude-agent-tui/compare/v0.13.1...v0.13.2) (2026-09-11)


### Infrastructure

* **trufflehog:** pin the scanner, not just the wrapper ([#98](https://github.com/lucascouts/claude-agent-tui/issues/98)) ([2e94022](https://github.com/lucascouts/claude-agent-tui/commit/2e94022dc0a2f4ec8c681bd99191636a35721ce5))

## [0.13.1](https://github.com/lucascouts/claude-agent-tui/compare/v0.13.0...v0.13.1) (2026-09-11)


### Infrastructure

* **deps:** bump trufflesecurity/trufflehog from 3.97.1 to 3.97.4 ([#95](https://github.com/lucascouts/claude-agent-tui/issues/95)) ([58b7e24](https://github.com/lucascouts/claude-agent-tui/commit/58b7e2472de6f4574fd4cac111b0cfdd3cd5b407))

## [0.13.0](https://github.com/lucascouts/claude-agent-tui/compare/v0.12.2...v0.13.0) (2026-09-05)


### Added

* **catalog:** add Fable 5.1, and port the two reachable v0.71.0 fragments ([be3bd81](https://github.com/lucascouts/claude-agent-tui/commit/be3bd8150d0ed5bb033826765ca598abb00d1675))

## [0.12.2](https://github.com/lucascouts/claude-agent-tui/compare/v0.12.1...v0.12.2) (2026-09-05)


### Infrastructure

* **deps:** reach the same pins as the ACP fork, and pay 1.4.0's two removals ([1d5c124](https://github.com/lucascouts/claude-agent-tui/commit/1d5c124f69694829dd918ad8fbc4ad82f0f15b56))

## [0.12.1](https://github.com/lucascouts/claude-agent-tui/compare/v0.12.0...v0.12.1) (2026-09-05)


### Documentation

* sanitise the one path that hid behind a slash ([#92](https://github.com/lucascouts/claude-agent-tui/issues/92)) ([86536c4](https://github.com/lucascouts/claude-agent-tui/commit/86536c49f03a5ea3b42e67adf35c5d275a6edfae))


### Infrastructure

* **deps:** bump anchore/sbom-action from 0.24.0 to 0.24.2 ([#86](https://github.com/lucascouts/claude-agent-tui/issues/86)) ([58c8f61](https://github.com/lucascouts/claude-agent-tui/commit/58c8f615d1f1bc4245b70576b5d733affb7528a8))
* **deps:** bump fast-uri from 3.1.5 to 3.1.7 ([#82](https://github.com/lucascouts/claude-agent-tui/issues/82)) ([66ac29d](https://github.com/lucascouts/claude-agent-tui/commit/66ac29de71efa5a34b92270f5487e60eeb3302af))
* **deps:** bump github/codeql-action/upload-sarif ([#85](https://github.com/lucascouts/claude-agent-tui/issues/85)) ([5fb041a](https://github.com/lucascouts/claude-agent-tui/commit/5fb041ae313e341c9175291fcf115bea1f842ec0))
* **deps:** bump qs from 6.15.3 to 6.16.0 ([#83](https://github.com/lucascouts/claude-agent-tui/issues/83)) ([02a7eee](https://github.com/lucascouts/claude-agent-tui/commit/02a7eeeb48718e1a457077b26f6ea7a0e834c083))
* **deps:** bump the minor group across 1 directory with 19 updates ([#90](https://github.com/lucascouts/claude-agent-tui/issues/90)) ([4f1d93f](https://github.com/lucascouts/claude-agent-tui/commit/4f1d93f47c8c3714ac7e063c8c1e105d2a67f7d6))
* **deps:** bump trufflesecurity/trufflehog from 3.97.0 to 3.97.1 ([#84](https://github.com/lucascouts/claude-agent-tui/issues/84)) ([90c16c2](https://github.com/lucascouts/claude-agent-tui/commit/90c16c2b87eb129654843f04ca955381c2ffaacc))
* raise the Build timeout to 15 minutes, where a cache miss fits ([#89](https://github.com/lucascouts/claude-agent-tui/issues/89)) ([888881a](https://github.com/lucascouts/claude-agent-tui/commit/888881ab139578ffd3d4ed4d4d6b5730f81859d9))

## [0.12.0](https://github.com/lucascouts/claude-agent-tui/compare/v0.11.1...v0.12.0) (2026-09-02)


### Added

* **parity:** land the SDK alignment and the four upstream ports ([#80](https://github.com/lucascouts/claude-agent-tui/issues/80)) ([620e00b](https://github.com/lucascouts/claude-agent-tui/commit/620e00ba778c8e8ca737520175fb4a615e702c81))


### Infrastructure

* **deps:** bump eventsource-parser from 3.1.0 to 3.1.1 ([#77](https://github.com/lucascouts/claude-agent-tui/issues/77)) ([2a385f1](https://github.com/lucascouts/claude-agent-tui/commit/2a385f13cf07143e186612aad039649d807bc783))
* **deps:** Bump github/codeql-action/upload-sarif ([#74](https://github.com/lucascouts/claude-agent-tui/issues/74)) ([7dd21a4](https://github.com/lucascouts/claude-agent-tui/commit/7dd21a432dc92091d40237eb6e3ba8d12ae2d9da))
* **deps:** Bump google/osv-scanner-action/osv-scanner-action ([#75](https://github.com/lucascouts/claude-agent-tui/issues/75)) ([06a430a](https://github.com/lucascouts/claude-agent-tui/commit/06a430a58f6edf4c63076302f02211475b71ae14))
* **deps:** bump the minor group with 5 updates, and drop the case it removes ([#76](https://github.com/lucascouts/claude-agent-tui/issues/76)) ([4f86e30](https://github.com/lucascouts/claude-agent-tui/commit/4f86e304f09126a5ba9b940c6672c84ff561ceef))
* ignore .epic here too, where the guard was missing ([#79](https://github.com/lucascouts/claude-agent-tui/issues/79)) ([5d8e78b](https://github.com/lucascouts/claude-agent-tui/commit/5d8e78bb07a6df547d3cb9cbf3d2c6e170dca095))

## [0.11.1](https://github.com/lucascouts/claude-agent-tui/compare/v0.11.0...v0.11.1) (2026-08-26)


### Fixed

* **084:** replace the TaskList line regex with a linear scanner (CodeQL 16, 17) ([f959eb2](https://github.com/lucascouts/claude-agent-tui/commit/f959eb2469323b2526f1e615314e61044464d617))

## [0.11.0](https://github.com/lucascouts/claude-agent-tui/compare/v0.10.3...v0.11.0) (2026-08-26)


### Added

* **083:** port Skill tool calls and repair the Task* plan ([#986](https://github.com/lucascouts/claude-agent-tui/issues/986), [#974](https://github.com/lucascouts/claude-agent-tui/issues/974)) ([a46fadb](https://github.com/lucascouts/claude-agent-tui/commit/a46fadb58c86afbaabecd9340382ec293c6ed4b2))


### Infrastructure

* **083:** take claude-agent-sdk 0.3.232, re-converging with upstream ([3c0bc47](https://github.com/lucascouts/claude-agent-tui/commit/3c0bc4703427e289792082d7c8654eed17e04006))

## [0.10.3](https://github.com/lucascouts/claude-agent-tui/compare/v0.10.2...v0.10.3) (2026-08-24)


### Infrastructure

* bring @anthropic-ai/claude-agent-sdk up to 0.3.226 ([#71](https://github.com/lucascouts/claude-agent-tui/issues/71)) ([a439bd1](https://github.com/lucascouts/claude-agent-tui/commit/a439bd17c7cdb040e6239df8efd0a3511c74ec3d))
* **deps:** Bump github/codeql-action/upload-sarif ([#65](https://github.com/lucascouts/claude-agent-tui/issues/65)) ([8c910c0](https://github.com/lucascouts/claude-agent-tui/commit/8c910c05603f11958e6ebb7076b3dec27d7cd90d))
* **deps:** Bump google/osv-scanner-action/osv-scanner-action ([#61](https://github.com/lucascouts/claude-agent-tui/issues/61)) ([f5e0a25](https://github.com/lucascouts/claude-agent-tui/commit/f5e0a251a5927521e7a9e991eabcedf8215a79b7))
* **deps:** Bump the minor group across 1 directory with 19 updates ([#66](https://github.com/lucascouts/claude-agent-tui/issues/66)) ([bd0455c](https://github.com/lucascouts/claude-agent-tui/commit/bd0455c0850a0741a14647c9e59b3e5bc2f4d6ec))
* **deps:** Bump trufflesecurity/trufflehog from 3.96.0 to 3.97.0 ([#64](https://github.com/lucascouts/claude-agent-tui/issues/64)) ([bf6854d](https://github.com/lucascouts/claude-agent-tui/commit/bf6854dc579349aca874c7d627f39983a9466ea9))

## [0.10.2](https://github.com/lucascouts/claude-agent-tui/compare/v0.10.1...v0.10.2) (2026-08-23)


### Fixed

* report the live model on a resumed session ([8ad9cea](https://github.com/lucascouts/claude-agent-tui/commit/8ad9ceac33ac791711032c3bdd4c376f530706f8))

## [0.10.1](https://github.com/lucascouts/claude-agent-tui/compare/v0.10.0...v0.10.1) (2026-08-09)


### Infrastructure

* drop Scorecard's push trigger, it races the CI it measures ([aede516](https://github.com/lucascouts/claude-agent-tui/commit/aede5164a1c30f4fe9ba0826fbf5947ec7c988ba))

## [0.10.0](https://github.com/lucascouts/claude-agent-tui/compare/v0.9.0...v0.10.0) (2026-08-09)


### ⚠ BREAKING CHANGES

* engines.node moves from >=20 to >=24. Installs on Node 20, 22 and 23 are no longer supported.

### Added

* add a --version flag reporting package, fork point and claude versions ([ab2dfe4](https://github.com/lucascouts/claude-agent-tui/commit/ab2dfe4c6eb98f13594aabd58d80f08a7f7abce5))
* require Node &gt;=24 (active LTS) ([a2fcbcc](https://github.com/lucascouts/claude-agent-tui/commit/a2fcbcca6553ecc9d5039ede21e003fcd3bd3778))


### Infrastructure

* **deps-dev:** bump @types/node to 26.1.2 and acorn to 8.18.0 ([d5b25fb](https://github.com/lucascouts/claude-agent-tui/commit/d5b25fb3d69d7f89e3a1a7fca0a7db73683c0d86))
* **deps:** Bump github/codeql-action/upload-sarif ([96480c4](https://github.com/lucascouts/claude-agent-tui/commit/96480c4dfc4ba6589fe1fb97fe2a2370214c3140))
* **deps:** Bump github/codeql-action/upload-sarif from 4.37.3 to 4.37.4 ([9ccb06b](https://github.com/lucascouts/claude-agent-tui/commit/9ccb06b1caf11a69cc99a068cff7e6fdcbb2fd09))
* let release-please actually read release-please-config.json ([17752f7](https://github.com/lucascouts/claude-agent-tui/commit/17752f74081e5f79fde3ea021df32763b6949d8e))
* pin release-please tags to v&lt;version&gt;, not &lt;component&gt;-v&lt;version&gt; ([6d7b30e](https://github.com/lucascouts/claude-agent-tui/commit/6d7b30ecee16499d54244699988735670ccbbd29))

## [0.9.0](https://github.com/lucascouts/claude-agent-tui/compare/v0.8.0...v0.9.0) (2026-08-06)


### Features

* render tool results from the transcript's structured toolUseResult ([39c8296](https://github.com/lucascouts/claude-agent-tui/commit/39c8296266f672bf16e32e8ecf60bef4103efd8b))

## [0.8.0](https://github.com/lucascouts/claude-agent-tui/compare/v0.7.0...v0.8.0) (2026-07-11)


### Features

* **073:** fast mode toggle (Opus-only, live /fast inject, detect-before) ([23b296d](https://github.com/lucascouts/claude-agent-tui/commit/23b296daf29a9120515a47e51bbcf08383740d4b))
* **073:** live /fast signal classifier + opt-in probe (Task 1 spike, Task 3.1) ([7de04c6](https://github.com/lucascouts/claude-agent-tui/commit/7de04c61175ee5e1a502c710b4b132d4a181dfdf))
* **fork:** add Fable 5 to model selector; drop redundant sonnet[1m] + opusplan ([049e197](https://github.com/lucascouts/claude-agent-tui/commit/049e1977deb9b958060b4b50bd019fc637da9ac6))


### Bug Fixes

* eqeqeq-clean null check in clientSupportsBooleanConfigOptions ([0c213e4](https://github.com/lucascouts/claude-agent-tui/commit/0c213e4a7b29257c8d1448c0266862f096af3d0d))

## [0.7.0](https://github.com/lucascouts/claude-agent-tui/compare/v0.6.0...v0.7.0) (2026-07-02)


### Features

* **062:** implement ACP logout method ([1acfd68](https://github.com/lucascouts/claude-agent-tui/commit/1acfd68099be011b17c0e29dbf2310b22b269a57))
* **063:** offline available_commands discovery (commands + skills + plugins + built-ins) ([afce715](https://github.com/lucascouts/claude-agent-tui/commit/afce715e7b509fb5c219e5da9e73a151206fce59))
* **064:** deny AskUserQuestion at the gate (anti-stall bridge guard) ([0428714](https://github.com/lucascouts/claude-agent-tui/commit/0428714de45adef578d8f29d932b9732b1c805a2))
* **065:** relay AskUserQuestion via ACP elicitation (form), fail-closed degrade to 064 ([d1dfe6a](https://github.com/lucascouts/claude-agent-tui/commit/d1dfe6ab6a5fdbdbab242c823863cd9ee0414176))
* **072:** show model version/context in Zed selector descriptions ([496e976](https://github.com/lucascouts/claude-agent-tui/commit/496e97686665b0b28ee72f858a7cd6fa2e7b5fb6))


### Bug Fixes

* **061:** wire session/delete to the SDK-expected handler name ([f26c7a4](https://github.com/lucascouts/claude-agent-tui/commit/f26c7a4e9bceade682b6521f0081c8965a1ce355))
* **068:** report correct context-window size per model (200K vs 1M) ([31a1548](https://github.com/lucascouts/claude-agent-tui/commit/31a15486fc38b349820f4bdb4a20331577daa7ab))
* **069:** authoritative context window from the transcript + original /model descriptions ([bd46d0a](https://github.com/lucascouts/claude-agent-tui/commit/bd46d0ae46517f80cf61d44c8036dba1f34bf866))
* **070:** re-vendor baseline v0.39.0 → v0.53.0 (provenance + claude-agent-sdk 0.3.195) ([6f36e38](https://github.com/lucascouts/claude-agent-tui/commit/6f36e38f4fdfb540aefbe01dc19bf8c627f7da68))
* **071:** Sonnet 5 native 1M context window (version-aware sonnet resolver) ([77813b9](https://github.com/lucascouts/claude-agent-tui/commit/77813b9bbbe3a815cd3e7120d4b1aae756a96fa9))

## [0.6.0](https://github.com/lucascouts/claude-agent-tui/compare/v0.5.2...v0.6.0) (2026-06-29)


### Features

* **panel:** hybrid agent discovery — probe claude for canonical list + glob fallback ([29948ce](https://github.com/lucascouts/claude-agent-tui/commit/29948ce2fabad101eec0ea1bc84b8fe979be52a2))
* **panel:** live /effort + pre-interaction fresh re-spawn for agent/mode + optimistic mode feedback ([fa0b6b5](https://github.com/lucascouts/claude-agent-tui/commit/fa0b6b56a029c23b5865d3162955b586af07f042))
* **panel:** surface auto permission mode + realign model catalog to the original ([93e0d11](https://github.com/lucascouts/claude-agent-tui/commit/93e0d11beececd1a3e95a3f93db78f82f3b0a882))
* **panel:** ultracode effort-selector entry — sentinel + Option A apply (story 060) ([1c36be7](https://github.com/lucascouts/claude-agent-tui/commit/1c36be7835ccad82bc604007ec412b5d92686caa))
* **panel:** v0.52 parity — effort selector, agent picker, render fixes, title push ([b4e99d6](https://github.com/lucascouts/claude-agent-tui/commit/b4e99d6bea7486a52ff59cee23a19e9358a558b8))


### Bug Fixes

* **059:** claude-path tests→dist + SettingsManager fs.watch unref; devDeps v0.52 bump ([da5fd09](https://github.com/lucascouts/claude-agent-tui/commit/da5fd09df8ca6f4f446b3a772895e21860099da3))
* **effort:** map ultracode sentinel to xhigh at the mode/agent re-spawn seam (R1.2) ([39c215d](https://github.com/lucascouts/claude-agent-tui/commit/39c215d332ec0f0acbfb3eb8648e24080ac18ed4))
* **image:** satisfy eqeqeq in vision smoke + bind temp-image sink before promptToClaude ([266a777](https://github.com/lucascouts/claude-agent-tui/commit/266a777a7447a03ec4495b69b0275fe91e60905c))

## [0.5.2](https://github.com/lucascouts/claude-agent-tui/compare/v0.5.1...v0.5.2) (2026-06-27)


### Bug Fixes

* **gate:** live correlation + subagent attribution (story 055 sync) ([aa97908](https://github.com/lucascouts/claude-agent-tui/commit/aa979084e213be38f059fc1da74afafc001c1b53))

## [0.5.1](https://github.com/lucascouts/claude-agent-tui/compare/v0.5.0...v0.5.1) (2026-06-25)


### Bug Fixes

* **ci:** Cosign sign-blob --bundle (v4 deprecated --output-signature/-certificate) ([5c57a3f](https://github.com/lucascouts/claude-agent-tui/commit/5c57a3f573a16efab1b9b9ae824f9298e507ed06))

## [0.5.0](https://github.com/lucascouts/claude-agent-tui/compare/v0.4.0...v0.5.0) (2026-06-25)


### Features

* **049:** claude binary drift resilience — mirror sync ([c91b833](https://github.com/lucascouts/claude-agent-tui/commit/c91b8333d1cf3ed466a816d81af5befe4dfc5ff8))
* **054:** subagent permission relay (mirror) + PERMISSIONS.md ([9c8b308](https://github.com/lucascouts/claude-agent-tui/commit/9c8b30855974e200e3575d8ac0ebd8c58d993eef))

## [0.4.0](https://github.com/lucascouts/claude-agent-tui/compare/v0.3.1...v0.4.0) (2026-06-23)


### Features

* **deps:** update dependency chain + clear advisories (mirror fork story 047) ([99be617](https://github.com/lucascouts/claude-agent-tui/commit/99be61736fd49a920fd1f6bf98633ec5e214e3a0))


### Bug Fixes

* linear-time local-command marker stripping (CodeQL js/polynomial-redos) (mirror fork story 052) ([b75e9c9](https://github.com/lucascouts/claude-agent-tui/commit/b75e9c98bc8ec320e27340ade397e6c9e1936277))

## [0.3.1](https://github.com/lucascouts/claude-agent-tui/compare/v0.3.0...v0.3.1) (2026-06-19)


### Documentation

* note June 15 pause of the SDK billing split (README + npm description) ([a427339](https://github.com/lucascouts/claude-agent-tui/commit/a4273392379962431599140df3b47ec1127a8677))

## [0.3.0](https://github.com/lucascouts/claude-agent-tui/compare/v0.2.2...v0.3.0) (2026-06-19)


### Features

* live Agent Panel selectors (model/effort/permission-mode) + model-switch hang fix ([b1c56d4](https://github.com/lucascouts/claude-agent-tui/commit/b1c56d4804ece8574feee4fca1e6c20784b7fe48))


### Bug Fixes

* **046:** defer discovery + guard for in-place re-spawn (live boot-bypass stall) ([cd6ac2e](https://github.com/lucascouts/claude-agent-tui/commit/cd6ac2e4768ae2b878b824e67e4cf5fd184dcca9))
* **046:** permission mode drives the TUI + gate honors mode (Bug A) ([4826257](https://github.com/lucascouts/claude-agent-tui/commit/482625775ec35e239a6d40c64925e57f3d5a0139))
* **deps:** treat BetaFallbackBlock as no-op (@anthropic-ai/sdk 0.104) ([bdfff4b](https://github.com/lucascouts/claude-agent-tui/commit/bdfff4b613c157bcaf191a2cd808eb23bf23af53))

## [0.2.2](https://github.com/lucascouts/claude-agent-tui/compare/v0.2.1...v0.2.2) (2026-06-13)


### Miscellaneous Chores

* release 0.2.2 ([d93c027](https://github.com/lucascouts/claude-agent-tui/commit/d93c027182354acfaa770fca82b5cbf566b2f282))

## [0.2.1](https://github.com/lucascouts/claude-agent-tui/compare/v0.2.0...v0.2.1) (2026-06-12)


### Miscellaneous Chores

* release 0.2.1 ([1783f85](https://github.com/lucascouts/claude-agent-tui/commit/1783f85f4a1512b4b9480e1689f65fe024d10126))

## [0.2.0](https://github.com/lucascouts/claude-agent-tui/compare/v0.1.1...v0.2.0) (2026-06-12)


### Features

* migrate @agentclientprotocol/sdk to 0.25.0 (SessionModel → configOption "model") ([8d7b87d](https://github.com/lucascouts/claude-agent-tui/commit/8d7b87d23d7cf0288dd9e0f5548069d809b7cc09))
  * `0.25.0` removed the `SessionModel` protocol surface. Model selection now flows through the generic `configOptions` mechanism (`category: "model"`), built from `modelInfos` — the advertised selector content is unchanged.
  * Removed the dead legacy surface: the `SessionModelState` / `SetSessionModel*` types, the `unstable_setSessionModel` method, and the `models` field on `NewSessionResponse`. Internal model-matching logic (`resolveModelPreference`, `inferContextWindowFromModel`, …) is preserved unchanged.
  * Updated the `session-update-union` pin to `0.25.0`; the `SessionUpdate` union additively gained `plan_update` and `plan_removed`.
  * Dropped the `@agentclientprotocol/sdk` hold from Dependabot now that the migration has landed.

## [0.1.1](https://github.com/lucascouts/claude-agent-tui/compare/v0.1.0...v0.1.1) (2026-06-12)


### Bug Fixes

* **lint:** clear 10 eslint errors in src (no-undef, cause, default-case, const) ([617a2f5](https://github.com/lucascouts/claude-agent-tui/commit/617a2f5cfef722ba9e056b640f307bb00227883e))

## [0.1.0] - 2026-06-12

### Added

- ACP agent that drives the **Claude Code subscription TUI over a PTY**, rendering Claude Code threads in Zed and other ACP-compatible clients.
- Rendering of text, thinking, tool calls, structured diffs, TODO plans, and nested sub-agents.
- Token-usage updates, prompt input, cancellation, and session load/replay.
- `NOTICE` file with upstream attribution (Apache-2.0 derivative work).

### Changed

- **Engine rewrite**: spawns the `claude` subscription CLI in a pseudo-terminal and translates its JSONL transcript into ACP `session/update` notifications, instead of calling the Claude Agent SDK.
- `agentInfo.title` is reported as **"Claude Agent TUI"**.

### Removed

- Upstream vitest suite; the regression suite now runs under `node --test` (`npm test`).

[0.1.0]: https://github.com/lucascouts/claude-agent-tui/releases/tag/v0.1.0
