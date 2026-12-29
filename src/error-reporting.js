import {
  BrowserClient,
  dedupeIntegration,
  defaultStackParser,
  eventFiltersIntegration,
  getCurrentScope,
  globalHandlersIntegration,
  linkedErrorsIntegration,
  makeFetchTransport,
} from '@sentry/browser'

// A public ingest key: it can only send events.
const DSN = 'https://f85f46e15eb05e203ce8d9307e3a42fd@o4511115692146688.ingest.us.sentry.io/4512686637580288'

/**
 * Uncaught errors go to Sentry: what broke and where in the code. No page address, clicks, cookies or visitor.
 * A client with four integrations instead of Sentry.init(): 23 kB gzipped rather than 32.
 */
export function startErrorReporting(missed) {
  const client = new BrowserClient({
    dsn: DSN,
    environment: 'production',
    transport: makeFetchTransport,
    stackParser: defaultStackParser,
    integrations: [eventFiltersIntegration(), globalHandlersIntegration(), linkedErrorsIntegration(), dedupeIntegration()],
    dataCollection: {
      userInfo: false,
      cookies: false,
      httpHeaders: false,
      httpBodies: [],
      urlQueryParams: false,
      stackFrameVariables: false,
    },
    beforeSend: withoutVisitor,
  })
  getCurrentScope().setClient(client)
  client.init()
  for (const error of missed) client.captureException(error, undefined, getCurrentScope())
}

export function withoutVisitor(event) {
  delete event.request
  delete event.breadcrumbs
  delete event.extra
  delete event.user
  for (const exception of event.exception?.values ?? []) {
    for (const frame of exception.stacktrace?.frames ?? []) frame.filename = frame.filename?.replace(/[?#].*$/s, '')
  }
  return event
}
