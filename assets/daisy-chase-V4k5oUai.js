var e=`import { element } from 'tachyscope';
import { chase, paints } from '../press';
import { daisy } from '../prints';

export default element({
  id: 'daisy-chase', kind: 'loader', name: 'Daisy duet',
  line: 'Two prints of a flower pull each other along a dotted path.', paper: '#d6ccff',
  sample: '<div></div>',
  params: paints('#ff632d', '#ffe657'),
  setup(s) { return chase(s, daisy, 'pair'); },
});
`;export{e as default};