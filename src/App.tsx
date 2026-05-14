import { NewsletterForm } from './components/NewsletterForm';
import type { WidgetConfig } from './types/widget';

function App({ apiUrl, source, theme }: WidgetConfig) {
  return (
    <NewsletterForm apiUrl={apiUrl} source={source} theme={theme}/>
  )
}

export default App;