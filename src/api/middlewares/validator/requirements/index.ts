import mainRequirement from './main';
import usersRequirement from './users';
import rolesRequirement from './roles';
import adminTaxonsRequirement from './adminTaxon';
import taxonsRequirement from './taxon';

export default {
    ...mainRequirement,
    ...usersRequirement,
    ...rolesRequirement,
    ...adminTaxonsRequirement,
    ...taxonsRequirement
};
