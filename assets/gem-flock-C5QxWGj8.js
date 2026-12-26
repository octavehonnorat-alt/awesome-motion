var e=`import { element } from 'tachyscope';
import { flock, paints } from '../press';
import { gem } from '../prints';

export default element({
  id: 'gem-flock', kind: 'cursor', name: 'Crystal fan',
  line: 'Move the pointer to lead a fan of diamond prints.', paper: '#ffdee4',
  sample: '<div></div>',
  params: paints('#96aaff', '#ff91ca'),
  setup(s) { return flock(s, gem, 'fan'); },
});
`;export{e as default};