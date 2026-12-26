var e=`import { element } from 'tachyscope';
import { lettering, paints } from '../press';
import { bolt } from '../prints';

export default element({
  id: 'bolt-lettering', kind: 'type', name: 'Voltage slant type',
  line: 'A bolt rides above the letters as they slant.', paper: '#bdb6fa',
  sample: '<h2>Zap!</h2>',
  params: paints('#ffdc27', '#ffffff'),
  setup(s) { return lettering(s, bolt, 'bend'); },
});
`;export{e as default};