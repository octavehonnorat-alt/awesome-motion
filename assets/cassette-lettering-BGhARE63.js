var e=`import { element } from 'tachyscope';
import { lettering, paints } from '../press';
import { cassette } from '../prints';

export default element({
  id: 'cassette-lettering', kind: 'type', name: 'Mixtape wave type',
  line: 'A tape rides above the letters as they wave.', paper: '#cfc4ff',
  sample: '<h2>Tape</h2>',
  params: paints('#fa80bd', '#fce654'),
  setup(s) { return lettering(s, cassette, 'wave'); },
});
`;export{e as default};