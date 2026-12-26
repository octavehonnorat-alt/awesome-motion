var e=`import { element } from 'tachyscope';
import { lettering, paints } from '../press';
import { radar } from '../prints';

export default element({
  id: 'radar-lettering', kind: 'type', name: 'Sonar fan type',
  line: 'A radar rides above the letters as they fan.', paper: '#a9e3ce',
  sample: '<h2>Echo</h2>',
  params: paints('#66f4ae', '#ffff54'),
  setup(s) { return lettering(s, radar, 'fan'); },
});
`;export{e as default};