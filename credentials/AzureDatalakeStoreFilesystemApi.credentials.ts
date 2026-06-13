import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureDatalakeStoreFilesystemApi implements ICredentialType {
        name = 'N8nDevAzureDatalakeStoreFilesystemApi';

        displayName = 'Azure Datalake Store Filesystem API';

        icon: Icon = { light: 'file:../nodes/AzureDatalakeStoreFilesystem/azure-datalake-store-filesystem.png', dark: 'file:../nodes/AzureDatalakeStoreFilesystem/azure-datalake-store-filesystem.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Datalake Store Filesystem API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
