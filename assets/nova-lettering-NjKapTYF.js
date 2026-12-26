var e=`import { element } from 'tachyscope';
import { lettering, paints } from '../press';
import { nova } from '../prints';

export default element({
  id: 'nova-lettering', kind: 'type', name: 'Nova slant type',
  line: 'A star rides above the letters as they slant.', paper: '#ffb2ca',
  sample: '<h2>Pop!</h2>',
  params: paints('#e9ff59', '#ff916a'),
  setup(s) { return lettering(s, nova, 'bend'); },
});
`;export{e as default};