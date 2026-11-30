# Documentation versioning

SquidUI documentation is versioned with the public package and registry.

## Default behavior

The documentation site opens on the latest released version. The selected version is preserved in the URL so links can be shared without losing context.

## Historical versions

When a release is promoted, create an immutable documentation snapshot for that release and add it to the site's version manifest. A user working with an older SquidUI package can then select the matching documentation version instead of reading the latest API by accident.

Historical documentation must preserve:

- component APIs and props from that release;
- installation commands and package names from that release;
- registry and CLI behavior from that release;
- accessibility notes and known limitations from that release;
- links to the source tag or commit used to generate the snapshot.

Do not rewrite historical pages to describe newer APIs. Fix factual errors with a clearly marked documentation patch or create a new release snapshot.

## Release checklist

1. Build and validate the current docs.
2. Generate the version snapshot from the release commit.
3. Add the version to the manifest and mark only the newest release as `latest`.
4. Verify direct component links for the current and previous supported versions.
5. Keep the latest version selected for visitors without a version in the URL.
