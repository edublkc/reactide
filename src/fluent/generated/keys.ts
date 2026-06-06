import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '6a953a893e0f466c931f848ab26faf9f'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '6cfb6ca6f6a643b3a1a3fe4c36605410'
                    }
                }
                composite: [
                    {
                        table: 'sys_ux_lib_asset'
                        id: '17ca64f5827048e3812e006c678a9f0f'
                        key: {
                            name: 'x_681745_react_ide/vendor-react-dom--003b9c7e'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '243fcbfb14c94f248c53b79652e02d22'
                        key: {
                            name: 'x_681745_react_ide/main.js.map'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '593513ef763547d6aba5f779076d2ab1'
                        key: {
                            application_file: 'dca6d723df3a4a3c9db66b339a7c9031'
                            source_artifact: '60ab51a6cdd34accb1dea332268ecfa9'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: '60ab51a6cdd34accb1dea332268ecfa9'
                        key: {
                            name: 'x_681745_react_ide_home.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: '857ee8026e8747c6bbcd221ffa008274'
                        key: {
                            endpoint: 'x_681745_react_ide_home.do'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '867b3075db9f4fd4b8d2bdefeb3794c4'
                        key: {
                            application_file: '857ee8026e8747c6bbcd221ffa008274'
                            source_artifact: '60ab51a6cdd34accb1dea332268ecfa9'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '8966dfee03084c8daae763311c8d3ca6'
                        key: {
                            application_file: 'bd590087a9eb47eaa669d5ea6edd1d75'
                            source_artifact: '60ab51a6cdd34accb1dea332268ecfa9'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '9298ae21817e4bc180ffb07f645c4c0f'
                        key: {
                            application_file: '17ca64f5827048e3812e006c678a9f0f'
                            source_artifact: '60ab51a6cdd34accb1dea332268ecfa9'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'bd590087a9eb47eaa669d5ea6edd1d75'
                        key: {
                            name: 'x_681745_react_ide/main'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'd4835fc60dfb4354a4a39a478693f4f6'
                        key: {
                            application_file: '243fcbfb14c94f248c53b79652e02d22'
                            source_artifact: '60ab51a6cdd34accb1dea332268ecfa9'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'dca6d723df3a4a3c9db66b339a7c9031'
                        key: {
                            name: 'x_681745_react_ide/vendor-react-dom--003b9c7e.js.map'
                        }
                    },
                ]
            }
        }
    }
}
