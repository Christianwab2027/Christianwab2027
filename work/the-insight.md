[← Christian Hansen](../README.md)  ·  Publishing

![The Insight](../assets/the-insight.svg)

# How can one article appear in two places without two copies?

A student exploring a profession might want an interview first and a reading list later. The Insight brings interviews, articles, podcasts and study resources into one publication.

## One resource, two routes

An editor publishes a resource on its own page. The [IB directory](https://www.theinsightmain.com/resources/ib) then points to that page. If the explanation changes, the editor can correct it once. The trade-off is that a renamed route can break the directory.

```text
Publication ───┐
               ├──→ One article
IB directory ──┘
```

**Check it yourself.** Open a resource through the directory and compare its destination with the original article. A useful regression test checks both the destination and its heading.

[Open The Insight](https://www.theinsightmain.com/)
