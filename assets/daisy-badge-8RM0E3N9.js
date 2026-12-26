var e=`import { element } from 'tachyscope';
import { badge, paints } from '../press';
import { daisy } from '../prints';

export default element({
  id: 'daisy-badge', kind: 'button', name: 'Daisy pin',
  line: 'Press the pin to set the flower in motion.', paper: '#d6ccff',
  sample: '<button type="button">Open up</button>',
  params: paints('#ff632d', '#ffe657'),
  setup(s) { return badge(s, daisy, 'pin'); },
});
`;export{e as default};