import Resolver from '@forge/resolver';
import api, { route } from '@forge/api';

const resolver = new Resolver();

resolver.define('getCommentsCount', async (req) => {

    const issueKey = req.context.extension.issue.key;

    // Делаем запрос к Jira REST API от имени текущего пользователя
    const response = await api.asUser().requestJira(
        route`/rest/api/3/issue/${issueKey}/comment`
    );

    const data = await response.json();

    return {
        issueKey: issueKey,
        totalComments: data.total || 0,
    };
});

export const handler = resolver.getDefinitions();
