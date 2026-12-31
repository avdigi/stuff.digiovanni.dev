# stuff.digiovanni.dev

The home of https://stuff.digiovanni.dev. This repo owns the domain and decides what appears at each address. The projects live in their own repos.

| Address | Project |
|---|---|
| [/fmr](https://stuff.digiovanni.dev/fmr/) | [Forbidden-Memories-Fusions](https://github.com/avdigi/Forbidden-Memories-Fusions) |
| [/innout](https://stuff.digiovanni.dev/innout/) | [innout](https://github.com/avdigi/innout) |
| [/signcode](https://stuff.digiovanni.dev/signcode/) | [signcode-website](https://github.com/avdigi/signcode-website) |
| [/warframe](https://stuff.digiovanni.dev/warframe/) | Built files from [Warframe-Central](https://github.com/avdigi/Warframe-Central) |

The bare address goes to https://digiovanni.dev.

## Publish a project's latest version

```bash
git submodule update --init --remote signcode
git commit -am "Update signcode" && git push
```

## Add a project

```bash
git submodule add https://github.com/avdigi/<repo>.git <address>
git commit -am "Add <address>" && git push
```

The project's repo must be public, with an `index.html` at the top that uses relative links.
