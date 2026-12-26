var e=`import { element } from 'tachyscope';
import { textile, paints } from '../press';
import { daisy } from '../prints';

export default element({
  id: 'daisy-textile', kind: 'surface', name: 'Daisy wall',
  line: 'Sweep across offset rows of flower prints.', paper: '#d6ccff',
  sample: '<div></div>',
  params: paints('#ff632d', '#ffe657'),
  setup(s) { return textile(s, daisy, 'brick'); },
});
`;export{e as default};