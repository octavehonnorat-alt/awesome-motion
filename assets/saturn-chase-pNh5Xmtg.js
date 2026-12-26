var e=`import { element } from 'tachyscope';
import { chase, paints } from '../press';
import { saturn } from '../prints';

export default element({
  id: 'saturn-chase', kind: 'loader', name: 'Saturn trail',
  line: 'A planet leaves a dotted tail behind.', paper: '#bce8ff',
  sample: '<div></div>',
  params: paints('#799aff', '#ffc957'),
  setup(s) { return chase(s, saturn, 'tail'); },
});
`;export{e as default};