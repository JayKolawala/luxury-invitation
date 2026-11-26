import React from 'react';
import { SAMPLE_WEDDINGS } from './config/sampleWeddings';
import { LuxuryThemeProvider } from './themes/ThemeProvider';
import { LuxuryInvitationTemplate } from './components/luxury/LuxuryInvitationTemplate';

export const App: React.FC = () => {
  const activeConfig = SAMPLE_WEDDINGS.royal;

  return (
    <LuxuryThemeProvider
      initialPresetId="emerald-gold"
      initialOverrides={activeConfig.theme.overrides}
    >
      <LuxuryInvitationTemplate config={activeConfig} />
    </LuxuryThemeProvider>
  );
};

export default App;
