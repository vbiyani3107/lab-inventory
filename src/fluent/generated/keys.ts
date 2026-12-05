import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '4e72a34418014cb48ad4dbd9be2aad62'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '8b1dd5b522a54c1e8b0ade033450b693'
                    }
                }
            }
        }
    }
}
