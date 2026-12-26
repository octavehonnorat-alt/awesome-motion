var e=`import { element } from 'tachyscope';
import { flock, paints } from '../press';
import { saturn } from '../prints';

export default element({
  id: 'saturn-flock', kind: 'cursor', name: 'Saturn fan',
  line: 'Move the pointer to lead a fan of planet prints.', paper: '#bce8ff',
  sample: '<div></div>',
  params: paints('#799aff', '#ffc957'),
  setup(s) { return flock(s, saturn, 'fan'); },
});
`;export{e as default};