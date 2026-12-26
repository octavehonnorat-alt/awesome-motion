var e=`import { element } from 'tachyscope';
import { textile, paints } from '../press';
import { gem } from '../prints';

export default element({
  id: 'gem-textile', kind: 'surface', name: 'Crystal weave',
  line: 'Move through undulating columns of diamond prints.', paper: '#ffdee4',
  sample: '<div></div>',
  params: paints('#96aaff', '#ff91ca'),
  setup(s) { return textile(s, gem, 'weave'); },
});
`;export{e as default};