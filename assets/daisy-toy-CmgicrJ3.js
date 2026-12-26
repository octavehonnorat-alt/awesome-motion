var e=`import { element } from 'tachyscope';
import { toy, paints } from '../press';
import { daisy } from '../prints';

export default element({
  id: 'daisy-toy', kind: 'object', name: 'Daisy spins',
  line: 'Petals spin around a smiling face. Click and the flower spins.', paper: '#d6ccff',
  sample: '<button type="button" aria-label="Animate the flower"></button>',
  params: paints('#ff632d', '#ffe657'),
  setup(s) { return toy(s, daisy, 'spin'); },
});
`;export{e as default};