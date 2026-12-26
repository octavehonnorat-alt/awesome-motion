var e=`import { element } from 'tachyscope';
import { chase, paints } from '../press';
import { radar } from '../prints';

export default element({
  id: 'radar-chase', kind: 'loader', name: 'Sonar duet',
  line: 'Two prints of a radar pull each other along a dotted path.', paper: '#a9e3ce',
  sample: '<div></div>',
  params: paints('#66f4ae', '#ffff54'),
  setup(s) { return chase(s, radar, 'pair'); },
});
`;export{e as default};