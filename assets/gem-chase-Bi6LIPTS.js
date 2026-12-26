var e=`import { element } from 'tachyscope';
import { chase, paints } from '../press';
import { gem } from '../prints';

export default element({
  id: 'gem-chase', kind: 'loader', name: 'Crystal relay',
  line: 'Two diamonds trade places and sizes.', paper: '#ffdee4',
  sample: '<div></div>',
  params: paints('#96aaff', '#ff91ca'),
  setup(s) { return chase(s, gem, 'relay'); },
});
`;export{e as default};