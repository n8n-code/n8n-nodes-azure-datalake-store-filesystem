import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureDatalakeStoreFilesystem implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Datalake Store Filesystem',
                name: 'N8nDevAzureDatalakeStoreFilesystem',
                icon: { light: 'file:./azure-datalake-store-filesystem.png', dark: 'file:./azure-datalake-store-filesystem.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Creates Azure Data Lake Store filesystem client.',
                defaults: { name: 'Azure Datalake Store Filesystem' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureDatalakeStoreFilesystemApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
