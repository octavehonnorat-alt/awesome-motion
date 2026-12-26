var e=`import { element } from 'tachyscope';
import { flock, paints } from '../press';
import { daisy } from '../prints';

export default element({
  id: 'daisy-flock', kind: 'cursor', name: 'Daisy halo',
  line: 'Move the pointer to lead a halo of flower prints.', paper: '#d6ccff',
  sample: '<div></div>',
  params: paints('#ff632d', '#ffe657'),
  setup(s) { return flock(s, daisy, 'halo'); },
});
`;export{e as default};