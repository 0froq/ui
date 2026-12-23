import { NUXT_DEVTOOLS_GROUP_ID, onDevtoolsReady } from '@nuxt/devtools-kit'
import { addDevServerHandler, defineNuxtModule } from '@nuxt/kit'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'

const PAGE_SCRIPT_URL = '/__ui-annotator/page-script.mjs'
const NO_STORE = 'no-store'

/**
 * Serve the annotator page script and put Annotate on the Nuxt DevTools dock.
 * The package has no Nuxt module. Dev only.
 */
export default defineNuxtModule({
  meta: { name: 'ui-annotator' },
  setup(_options, nuxt) {
    if (!nuxt.options.dev) return

    const pageScript = createRequire(new URL('../package.json', import.meta.url)).resolve(
      'devframe-ui-annotator/client-script',
    )

    addDevServerHandler({
      route: PAGE_SCRIPT_URL,
      handler: async () =>
        new Response(await readFile(pageScript), {
          headers: {
            'content-type': 'text/javascript; charset=utf-8',
            'cache-control': NO_STORE,
          },
        }),
    })

    onDevtoolsReady(ctx => {
      ctx.docks.register(
        {
          id: 'ui-annotator',
          type: 'action',
          toggle: true,
          title: 'Annotate',
          icon: 'ph:cursor-duotone',
          groupId: NUXT_DEVTOOLS_GROUP_ID,
          action: {
            importFrom: PAGE_SCRIPT_URL,
            importName: 'startAnnotating',
          },
        },
        true,
      )
    })
  },
})
